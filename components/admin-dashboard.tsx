"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Download, Mail, Users, Calendar } from "lucide-react"
import { useRouter } from "next/navigation"
import Image from "next/image"

interface NewsletterEmail {
  id: string
  email: string
  created_at: string
}

export function AdminDashboard() {
  const [emails, setEmails] = useState<NewsletterEmail[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    fetchEmails()
  }, [])

  const fetchEmails = async () => {
    try {
      const { data, error } = await supabase
        .from("newsletter_emails")
        .select("*")
        .order("created_at", { ascending: false })

      if (error) {
        console.error("Error fetching emails:", error)
        return
      }

      setEmails(data || [])
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push("/")
  }

  const exportToCSV = () => {
    const csvContent = [
      ["Email", "Subscription Date"],
      ...emails.map((email) => [email.email, new Date(email.created_at).toLocaleDateString()]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `jnj-faith-newsletter-subscribers-${new Date().toISOString().split("T")[0]}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  const deleteEmail = async (id: string) => {
    try {
      const { error } = await supabase.from("newsletter_emails").delete().eq("id", id)

      if (error) {
        console.error("Error deleting email:", error)
        return
      }

      setEmails(emails.filter((email) => email.id !== id))
    } catch (error) {
      console.error("Error:", error)
    }
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/jnj-faith-logo.png"
              alt="JNJ Faith Publishing"
              width={80}
              height={40}
              className="h-8 w-auto object-contain"
            />
            <div>
              <h1 className="text-3xl font-serif italic text-foreground">JNJ Faith Admin</h1>
              <p className="text-muted-foreground">Newsletter Subscriber Management</p>
            </div>
          </div>
          <Button onClick={handleSignOut} variant="outline">
            Sign Out
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="mb-8 grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Subscribers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{emails.length}</div>
              <p className="text-xs text-muted-foreground">Newsletter subscribers</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Latest Signup</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {emails.length > 0 ? new Date(emails[0].created_at).toLocaleDateString() : "No signups"}
              </div>
              <p className="text-xs text-muted-foreground">Most recent subscriber</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Week</CardTitle>
              <Mail className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {
                  emails.filter((email) => new Date(email.created_at) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000))
                    .length
                }
              </div>
              <p className="text-xs text-muted-foreground">New subscribers</p>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="mb-6 flex gap-4">
          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
              <Button>
                <Mail className="mr-2 h-4 w-4" />
                View All Emails
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh]">
              <DialogHeader>
                <DialogTitle>Newsletter Subscribers</DialogTitle>
                <DialogDescription>
                  Manage your newsletter subscriber list. Total: {emails.length} subscribers
                </DialogDescription>
              </DialogHeader>
              <div className="overflow-auto max-h-[60vh]">
                {isLoading ? (
                  <div className="flex items-center justify-center p-8">
                    <div className="text-muted-foreground">Loading subscribers...</div>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Email</TableHead>
                        <TableHead>Subscription Date</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {emails.map((email) => (
                        <TableRow key={email.id}>
                          <TableCell className="font-medium">{email.email}</TableCell>
                          <TableCell>{new Date(email.created_at).toLocaleDateString()}</TableCell>
                          <TableCell>
                            <Button variant="destructive" size="sm" onClick={() => deleteEmail(email.id)}>
                              Remove
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </div>
            </DialogContent>
          </Dialog>

          <Button onClick={exportToCSV} variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
        </div>

        {/* Quick Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Subscribers</CardTitle>
            <CardDescription>Latest 5 newsletter signups</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-muted-foreground">Loading...</div>
            ) : emails.length === 0 ? (
              <div className="text-muted-foreground">No subscribers yet</div>
            ) : (
              <div className="space-y-2">
                {emails.slice(0, 5).map((email) => (
                  <div key={email.id} className="flex items-center justify-between p-2 rounded border">
                    <span className="font-medium">{email.email}</span>
                    <Badge variant="secondary">{new Date(email.created_at).toLocaleDateString()}</Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
