import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface UserProfileCardProps {
    name: string
    email: string
    role: string
    onEdit?: () => void
}

export function UserProfileCard({ name, email, role, onEdit }: UserProfileCardProps) {
    return (
        <Card className="w-[350px]">
            <CardHeader>
                <CardTitle>{name}</CardTitle>
                <CardDescription>{role}</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="text-sm text-gray-500">
                    Email: <span className="text-gray-900">{email}</span>
                </div>
            </CardContent>
            <CardFooter className="flex justify-end">
                <Button variant="outline" onClick={onEdit}>Edit Profile</Button>
            </CardFooter>
        </Card>
    )
}
