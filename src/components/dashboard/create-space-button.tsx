// src/components/dashboard/create-space-button.tsx
'use client';

import { useState } from "react";
import { Copy, Plus, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// ✅ import the server action
import { createSpace } from "@/lib/actions/create-space";
import { toast } from "sonner";

export default function CreateSpaceButton() {
  const [spaceName, setSpaceName] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [inviteLink, setInviteLink] = useState('');

  const handleCreateSpace = async () => {
    try {
      setIsCreating(true);
      const result = await createSpace(spaceName);
      const fullLink = `${window.location.origin}/join-space/${result.inviteKey}`;
      setInviteLink(fullLink);
      await navigator.clipboard.writeText(fullLink); // ✅ auto copy
    } catch (err) {
      alert("Failed to create space.");
      console.error(err);
    } finally {
      setIsCreating(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(inviteLink);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Join my space!',
          text: 'Here’s the invite link:',
          url: inviteLink,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      alert('Sharing is not supported on this device.');
    }
  };

  return (
    <AlertDialog>
      <Tooltip>
        <TooltipTrigger asChild>
          <AlertDialogTrigger asChild>
            <Button className="w-12 h-12 rounded-lg flex items-center justify-center transition-colors">
              <Plus />
            </Button>
          </AlertDialogTrigger>
        </TooltipTrigger>
        <TooltipContent>
          <p>Create a space</p>
        </TooltipContent>
      </Tooltip>

      <AlertDialogContent className="max-w-2xl">
        <AlertDialogHeader>
          <AlertDialogTitle>Create or Join a Space</AlertDialogTitle>
          <AlertDialogDescription>
            Choose how you want to proceed.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <Tabs defaultValue="create" className="mt-4">
          <TabsList>
            <TabsTrigger value="create">Create</TabsTrigger>
            <TabsTrigger value="join">Join</TabsTrigger>
          </TabsList>

          <TabsContent value="create">
            <Card>
              <CardHeader>
                <CardTitle>Create Space</CardTitle>
                <CardDescription>Start a brand new space for your team.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="space-name">Space Name</Label>
                  <Input
                    id="space-name"
                    placeholder="e.g. Design Team"
                    value={spaceName}
                    onChange={(e) => setSpaceName(e.target.value)}
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button disabled={isCreating} onClick={() => {
                    handleCreateSpace();
                    const loadingToastId = toast.loading("Creating space...");
                    setTimeout(() => {
                      toast.dismiss(loadingToastId);
                    }, 300);
                    setTimeout(() => {
                      toast.success("Space created successfully");
                    }, 300);
                    }}>
                  {isCreating ? "Creating..." : "Create Space"}
                </Button>
              </CardFooter>

              {/* ✅ Invite Link Section */}
              {inviteLink && (
                <CardContent className="mt-4 p-4 bg-muted rounded-md border text-sm flex items-center justify-between gap-2">
                  <span className="truncate">{inviteLink}</span>
                  <div className="flex gap-2">
                    <Button size="icon" variant="outline" onClick={() => {
                        handleCopy();
                        toast.success("Link copied");
                    }}>
                      <Copy size={16} />
                    </Button>
                    <Button size="icon" variant="outline" onClick={() => {
                        handleShare();
                    // toast.loading("Opening share...");
                    const loadingToastId = toast.loading("Opening share...");
                    setTimeout(() => {
                      toast.dismiss(loadingToastId);
                    }, 300);
                    }}>
                      <Share2 size={16} />
                    </Button>
                  </div>
                </CardContent>
              )}
            </Card>
          </TabsContent>

          {/* 🔵 JOIN TAB (can be wired up later) */}
          <TabsContent value="join">
            <Card>
              <CardHeader>
                <CardTitle>Join Space</CardTitle>
                <CardDescription>
                  Join an existing space with an invite code.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="invite-code">Invite Code</Label>
                  <Input id="invite-code" placeholder="Paste your code here" />
                </div>
              </CardContent>
              <CardFooter>
                <Button>Join Space</Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
