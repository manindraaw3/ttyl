import columns from "./models/columns";
import connectDB from "./db";
import { Board, Column } from "./models"
import jobApplication from "./models/job-application";

const DEFAULT_COLUMS = [
    {
        name: "WishList", order: 0
    },
    {
        name: "Applied", order: 1
    },
    {
        name: "Interiviewing", order: 2
    },
    {
        name: "Offer", order: 3
    },
    {
        name: "Rejected", order: 4
    },
];


export async function InitilizeUserBoard(userId: string) {
    try {
        await connectDB()
        const existingBoard = await Board.findOne({
            userId,
            name: "Job Hunt",
        });

        if (existingBoard) {
            return existingBoard;
        }
        //create board
        const board = await Board.create({
            name: "Job Hunt",
            userId,
            columns: [],
        });

        //create default columns
        const columns = await Promise.all(
            DEFAULT_COLUMS.map((col) => Column.create({
                name: col.name,
                order: col.order,
                boardId: board._id,
                jobApplication: [],
            })
            )
        );

        board.columns = columns.map((col) => col._id);
        await board.save();

        return board;
    } catch (error) {
        throw error
    }
}