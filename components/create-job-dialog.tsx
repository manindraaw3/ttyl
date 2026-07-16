"use client";

import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "./ui/dialog";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useState } from "react";
import createJobApplication from "@/lib/actions/job-applications";
import { useRouter } from "next/navigation";

interface CreateJobApplicationDialogProps {
    columnId: string;
    boardId: string;
}

const INITIAL_FORM_DATA = {
    company: "",
    position: "",
    location: "",
    notes: "",
    salary: "",
    jobUrl: "",
    tags: "",
    description: "",
};

export default function CreateJobApplicationDialog({
    columnId,
    boardId,
}: CreateJobApplicationDialogProps) {
    const [open, setOpen] = useState<boolean>(false);
    const [formData, setFormData] = useState(INITIAL_FORM_DATA);
    const router = useRouter();


    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        try {
            const result = await createJobApplication({
                ...formData,
                columnId,
                boardId,
                tags: formData.tags
                    .split(",")
                    .map((tag) => tag.trim())
                    .filter((tag) => tag.length > 0),
            });

            if (!result.error) {
                setFormData(INITIAL_FORM_DATA);
                setOpen(false);
                router.refresh();
            } else {
                console.error("Failed to create job: ", result.error);
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger>
                <Button variant="outline">
                    <Plus />
                    Add Job
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Add Job Applicaition</DialogTitle>
                    <DialogDescription>Track a new Job application</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-2">
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="company">Company*</Label>
                                <Input id="company" required value={formData.company}
                                    onChange={(e) => setFormData({
                                        ...formData, company: e.target.value
                                    })} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="position">Position*</Label>
                                <Input id="position" required value={formData.position}
                                    onChange={(e) => setFormData({
                                        ...formData, position: e.target.value
                                    })} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="location">Location</Label>
                                <Input id="location" value={formData.location}
                                    onChange={(e) => setFormData({
                                        ...formData, location: e.target.value
                                    })} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="salary">Salary</Label>
                                <Input id="salary" value={formData.salary}
                                    onChange={(e) => setFormData({
                                        ...formData, salary: e.target.value
                                    })} />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="jobUrl">JOB Url</Label>
                            <Input id="jobUrl" placeholder="https://.." value={formData.jobUrl}
                                onChange={(e) => setFormData({
                                    ...formData, jobUrl: e.target.value
                                })} />
                        </div>

                        <div>
                            <Label htmlFor="tags">Tags</Label>
                            <Input id="tags" placeholder="React, Tailwind" value={formData.tags}
                                onChange={(e) => setFormData({
                                    ...formData, tags: e.target.value
                                })} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <Textarea id="description" rows={3} value={formData.description}
                                onChange={(e) => setFormData({
                                    ...formData, description: e.target.value
                                })} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="notes">Notes</Label>
                            <Textarea id="notes" rows={4} value={formData.notes}
                                onChange={(e) => setFormData({
                                    ...formData, notes: e.target.value
                                })} />
                        </div>
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                        <Button type="submit">Add</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}