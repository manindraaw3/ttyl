"use server";

import { getSession } from "../auth/auth";
import connectDB from "../db";
import { Board, Column, JobApplication } from "../models";
import jobApplication from "../models/job-application";
import { revalidatePath } from "next/cache";

interface JobApplicationData {
    company: string;
    position: string;
    location?: string;
    notes?: string;
    salary?: string;
    jobUrl?: string;
    columnId: string;
    boardId: string;
    tags?: string[];
    description?: string;
}
export default async function createJobApplication(
    data: JobApplicationData
) {
    const session = await getSession();

    if (!session?.user) {
        return { error: "Unauthorized" };
    }

    await connectDB();
    const {
        company,
        position,
        location,
        notes,
        salary,
        jobUrl,
        columnId,
        boardId,
        tags,
        description,
    } = data;
    if (!company || !position || !columnId || !boardId) {
        return { error: "Missing required fields" };
    }
    // Verify board ownership
    const board = await Board.findOne({
        _id: boardId,
        userId: session.user.id,
    });

    if (!board) {
        return { error: "Board not found" };
    }

    const column = await Column.findOne({
        _id: columnId,
        boardId: boardId,
    });

    if (!column) {
        return { error: "Column not found" };
    };

    const maxOrder = (await JobApplication.findOne({ columnId })
        .sort({ order: -1 })
        .select("order")
        .lean()) as { order: number } | null;

    const jobApplication = await JobApplication.create({
        company,
        position,
        location,
        notes,
        salary,
        jobUrl,
        columnId,
        boardId,
        userId: session.user.id,
        tags: tags || [],
        description,
        status: "applied",
        order: maxOrder ? maxOrder.order + 1 : 0,
    });

    await Column.findByIdAndUpdate(columnId, {
        $push: { jobApplications: jobApplication._id },
    });

    
    revalidatePath("/dashboard");

    return { data: JSON.parse(JSON.stringify(jobApplication)) };
}

export async function updateJobApplication(id: string,
    updates: {
        company: string;
        position: string;
        location?: string;
        notes?: string;
        salary?: string;
        jobUrl?: string;
        columnId: string;
        boardId: string;
        tags?: string[];
        description?: string;
    }
) {
    await connectDB();
    const session = await getSession();
    if (!session?.user) {
        return { error: "Unauthorized" }
    }

    const jobApplication = await JobApplication.findById(id);

    if (!jobApplication) {
        return { error: "Not found" }
    }

    if (jobApplication.userId !== session.user.id) {
        return { error: "Unauthorized" }
    }

    const { columnId, ...otherUpdates } = updates;

    Object.assign(jobApplication, otherUpdates);

    if (jobApplication.columnId.toString() !== columnId) {
        // remove from old column
        await Column.findByIdAndUpdate(jobApplication.columnId, {
            $pull: {
                jobApplications: jobApplication._id,
            },
        });

        // add to new column
        const newColumn = await Column.findOne({
            _id: columnId,
            boardId: updates.boardId,
        });

        if (!newColumn) {
            return { error: "Column not found" };
        }

        await Column.findByIdAndUpdate(columnId, {
            $push: {
                jobApplications: jobApplication._id,
            },
        });

        // determine new order
        const maxOrder = await JobApplication.findOne({ columnId })
            .sort({ order: -1 })
            .select("order")
            .lean() as { order: number } | null;

        jobApplication.columnId = columnId;
        jobApplication.order = maxOrder ? maxOrder.order + 1 : 0;

    }
    await jobApplication.save();

    
    revalidatePath("/dashboard");
    return {
        data: JSON.parse(JSON.stringify(jobApplication)),
    };
}

export async function deleteJobApplication(id: string) {
    await connectDB();

    const session = await getSession();

    if (!session?.user) {
        return { error: "Unauthorized" };
    }

    const job = await JobApplication.findById(id);

    if (!job) {
        return { error: "Not found" };
    }

    if (job.userId !== session.user.id) {
        return { error: "Unauthorized" };
    }

    await Column.findByIdAndUpdate(job.columnId, {
        $pull: {
            jobApplications: job._id,
        },
    });

    await JobApplication.findByIdAndDelete(id);

    revalidatePath("/dashboard");

    return { success: true };
}