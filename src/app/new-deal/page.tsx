import NewDealForm from "@/components/new-deal-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewDealPage() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
        <div className="w-full max-w-2xl relative">
            <Button asChild variant="ghost" size="icon" className="absolute -top-14 left-0">
                <Link href="/">
                    <ArrowLeft className="h-4 w-4"/>
                    <span className="sr-only">Back</span>
                </Link>
            </Button>
            <Card>
                <CardHeader>
                    <CardTitle>Create a New Deal</CardTitle>
                    <CardDescription>
                        Enter the deal details below. Our AI will automatically categorize it and suggest relevant tags for you.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <NewDealForm />
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
