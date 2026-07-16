"use client";

import { JobApplication, Column } from "@/lib/models/models.types";
import { Card, CardContent } from "./ui/card";
import { ExternalLink, MoreVertical, Trash2 } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger } from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";
import EditJobApplicationDialog from "./edit-job";
import {
    updateJobApplication,
    deleteJobApplication,
} from "@/lib/actions/job-applications";

interface JobApplicationCardProps {
    job: JobApplication;
    columns: Column[];
}

export default function JobApplicationCard({
    job,
    columns,
}: JobApplicationCardProps) {
    const router = useRouter();
    return <>
        <Card
            className="cursor-pointer transition-shadow hover:shadow-lg bg-white group shadow-sm" >
            <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm mb-1">{job.position}</h3>
                        <p className="text-xs text-muted-foreground mb-2">{job.company}</p>
                        {job.description && (
                            <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{job.description}</p>
                        )}
                        {job.tags && (
                            <div className="flex flex-wrap gap-1 mb-2">{job.tags.map((tags, key) => (
                                <span key={key} className="px-2 py-0.5 text-xs rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">{tags}</span>
                            ))}</div>
                        )}
                        {job.jobUrl && (
                            <a className="inline-flex items-center gap-1 text-xs text-primary hover:underline mt-1" href="jobUrl" target="_blank" onClick={(e) => e.stopPropagation()}>
                                <ExternalLink className="h-3 w-3" />
                            </a>
                        )}
                    </div>
                    <div className="flex items-start gap-1">
                        <DropdownMenu>
                            <DropdownMenuTrigger>
                                <Button variant="ghost" size="icon" className="h-6 w-6">
                                    <MoreVertical />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <EditJobApplicationDialog job={job} />
                                {columns.length > 1 && (
                                    <DropdownMenuSub>
                                        <DropdownMenuSubTrigger>
                                            Move to
                                        </DropdownMenuSubTrigger>

                                        <DropdownMenuSubContent>
                                            {columns
                                                .filter((c) => c._id !== job.columnId)
                                                .map((column, key) => (
                                                    <DropdownMenuItem
                                                        key={column._id}
                                                        onClick={async () => {
                                                            const result = await updateJobApplication(job._id, {
                                                                company: job.company,
                                                                position: job.position,
                                                                location: job.location,
                                                                notes: job.notes,
                                                                salary: job.salary,
                                                                jobUrl: job.jobUrl,
                                                                tags: job.tags,
                                                                description: job.description,
                                                                boardId: job.boardId,
                                                                columnId: column._id,
                                                            });
                                                            console.log(result);
                                                            console.log("before");
                                                            router.refresh();
                                                            console.log("after");
                                                        }}
                                                    >
                                                        {column.name}
                                                    </DropdownMenuItem>
                                                ))}
                                        </DropdownMenuSubContent>
                                    </DropdownMenuSub>
                                )}
                                <DropdownMenuItem
                                    onClick={async () => {
                                        if (!confirm("Delete this job application?")) return;

                                        const result = await deleteJobApplication(job._id);

                                        if (!result.error) {
                                            router.refresh();
                                        }
                                    }}
                                >
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Delete
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            </CardContent>
        </Card >
    </>;
}
