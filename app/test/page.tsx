"use client"

import * as React from "react"
import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function TestPage() {
  const [testEmail, setTestEmail] = useState("test@example.com")
  const [result, setResult] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)
  const [emails, setEmails] = useState<any[]>([])

  const supabase = createClient()

  const testConnection = async () => {
    setIsLoading(true)
    setResult("Testing connection...")
    
    try {
      // Test basic connection
      const { data, error } = await supabase.from('newsletter_emails').select('count').limit(1)
      
      if (error) {
        setResult(`❌ Connection failed: ${error.message}`)
        return
      }
      
      setResult("✅ Supabase connection successful!")
      
      // Test inserting a test email
      const { data: insertData, error: insertError } = await supabase
        .from('newsletter_emails')
        .insert([{ email: testEmail }])
        .select()
      
      if (insertError) {
        if (insertError.code === '23505') {
          setResult("✅ Connection successful! (Test email already exists)")
        } else {
          setResult(`❌ Insert test failed: ${insertError.message}`)
        }
      } else {
        setResult("✅ Connection and insert test successful!")
      }
      
    } catch (error) {
      setResult(`❌ Error: ${error}`)
    } finally {
      setIsLoading(false)
    }
  }

  const fetchEmails = async () => {
    try {
      const { data, error } = await supabase
        .from('newsletter_emails')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10)
      
      if (error) {
        setResult(`❌ Fetch failed: ${error.message}`)
        return
      }
      
      setEmails(data || [])
      setResult(`✅ Fetched ${data?.length || 0} emails successfully`)
    } catch (error) {
      setResult(`❌ Fetch error: ${error}`)
    }
  }

  const clearTestData = async () => {
    try {
      const { error } = await supabase
        .from('newsletter_emails')
        .delete()
        .eq('email', testEmail)
      
      if (error) {
        setResult(`❌ Clear failed: ${error.message}`)
        return
      }
      
      setResult("✅ Test data cleared successfully")
      setEmails([])
    } catch (error) {
      setResult(`❌ Clear error: ${error}`)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Supabase Connection Test</h1>
          <p className="text-slate-600">Test your Supabase setup and database connection</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Test Connection Card */}
          <Card>
            <CardHeader>
              <CardTitle>Test Connection</CardTitle>
              <CardDescription>Verify Supabase is working correctly</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="testEmail">Test Email</Label>
                <Input
                  id="testEmail"
                  value={testEmail}
                  onChange={(e) => setTestEmail(e.target.value)}
                  placeholder="test@example.com"
                />
              </div>
              
              <div className="space-y-2">
                <Button 
                  onClick={testConnection} 
                  disabled={isLoading}
                  className="w-full"
                >
                  {isLoading ? "Testing..." : "Test Connection"}
                </Button>
                
                <Button 
                  onClick={fetchEmails} 
                  variant="outline"
                  className="w-full"
                >
                  Fetch Emails
                </Button>
                
                <Button 
                  onClick={clearTestData} 
                  variant="destructive"
                  className="w-full"
                >
                  Clear Test Data
                </Button>
              </div>
              
              <div className="p-3 bg-slate-100 rounded-lg">
                <p className="text-sm font-mono">{result || "Click 'Test Connection' to start"}</p>
              </div>
            </CardContent>
          </Card>

          {/* Results Card */}
          <Card>
            <CardHeader>
              <CardTitle>Database Results</CardTitle>
              <CardDescription>Current emails in database</CardDescription>
            </CardHeader>
            <CardContent>
              {emails.length === 0 ? (
                <p className="text-slate-500 text-center py-8">No emails found</p>
              ) : (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {emails.map((email) => (
                    <div key={email.id} className="p-2 bg-slate-50 rounded border text-sm">
                      <div className="font-medium">{email.email}</div>
                      <div className="text-xs text-slate-500">
                        {new Date(email.created_at).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Instructions */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>What This Test Does</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>✅ <strong>Test Connection:</strong> Verifies Supabase client can connect</p>
            <p>✅ <strong>Test Insert:</strong> Tries to add a test email to database</p>
            <p>✅ <strong>Fetch Emails:</strong> Retrieves existing emails from database</p>
            <p>✅ <strong>Clear Test Data:</strong> Removes test emails</p>
            <p className="text-slate-600 mt-4">
              If all tests pass, your Supabase setup is working correctly!
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
} 