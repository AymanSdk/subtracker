"use client"

import { useState } from "react"
import {
  Bell,
  CreditCard,
  Download,
  Globe,
  Moon,
  Shield,
  Trash2,
  User,
} from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    upcomingPayments: true,
    trialExpiry: true,
    priceChanges: false,
    weeklyDigest: true,
    pushNotifications: false,
  })

  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john@example.com",
    currency: "USD",
    reminderDays: "3",
  })

  return (
    <AppShell>
      <div className="p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-foreground">Settings</h1>
          <p className="mt-1 text-muted-foreground">
            Manage your account preferences and notifications
          </p>
        </div>

        <Tabs defaultValue="profile" className="space-y-8">
          <TabsList className="bg-secondary">
            <TabsTrigger value="profile" className="gap-2">
              <User className="h-4 w-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="h-4 w-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="billing" className="gap-2">
              <CreditCard className="h-4 w-4" />
              Billing
            </TabsTrigger>
            <TabsTrigger value="data" className="gap-2">
              <Download className="h-4 w-4" />
              Data
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="mb-6 text-lg font-semibold text-card-foreground">
                Profile Information
              </h3>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={profile.name}
                    onChange={(e) =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) =>
                      setProfile({ ...profile, email: e.target.value })
                    }
                  />
                </div>
              </div>
              <Button className="mt-6">Save Changes</Button>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="mb-6 text-lg font-semibold text-card-foreground">
                Preferences
              </h3>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="currency">Default Currency</Label>
                  <Select
                    value={profile.currency}
                    onValueChange={(value) =>
                      setProfile({ ...profile, currency: value })
                    }
                  >
                    <SelectTrigger id="currency">
                      <Globe className="mr-2 h-4 w-4" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD ($)</SelectItem>
                      <SelectItem value="EUR">EUR (€)</SelectItem>
                      <SelectItem value="GBP">GBP (£)</SelectItem>
                      <SelectItem value="CAD">CAD ($)</SelectItem>
                      <SelectItem value="AUD">AUD ($)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reminderDays">
                    Default Reminder (Days Before)
                  </Label>
                  <Select
                    value={profile.reminderDays}
                    onValueChange={(value) =>
                      setProfile({ ...profile, reminderDays: value })
                    }
                  >
                    <SelectTrigger id="reminderDays">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 day</SelectItem>
                      <SelectItem value="3">3 days</SelectItem>
                      <SelectItem value="5">5 days</SelectItem>
                      <SelectItem value="7">7 days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Moon className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <h4 className="font-medium text-card-foreground">
                      Dark Mode
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      App is currently using dark theme
                    </p>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="mb-6 text-lg font-semibold text-card-foreground">
                Email Notifications
              </h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-card-foreground">
                      Upcoming Payment Alerts
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Get notified before subscription charges
                    </p>
                  </div>
                  <Switch
                    checked={notifications.upcomingPayments}
                    onCheckedChange={(checked) =>
                      setNotifications({
                        ...notifications,
                        upcomingPayments: checked,
                      })
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-card-foreground">
                      Trial Expiry Reminders
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Alerts before free trials end
                    </p>
                  </div>
                  <Switch
                    checked={notifications.trialExpiry}
                    onCheckedChange={(checked) =>
                      setNotifications({
                        ...notifications,
                        trialExpiry: checked,
                      })
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-card-foreground">
                      Price Change Alerts
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Notifications when subscription prices change
                    </p>
                  </div>
                  <Switch
                    checked={notifications.priceChanges}
                    onCheckedChange={(checked) =>
                      setNotifications({
                        ...notifications,
                        priceChanges: checked,
                      })
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-card-foreground">
                      Weekly Digest
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Summary of your subscription activity
                    </p>
                  </div>
                  <Switch
                    checked={notifications.weeklyDigest}
                    onCheckedChange={(checked) =>
                      setNotifications({
                        ...notifications,
                        weeklyDigest: checked,
                      })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="mb-6 text-lg font-semibold text-card-foreground">
                Push Notifications
              </h3>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-card-foreground">
                    Browser Notifications
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Receive push notifications in your browser
                  </p>
                </div>
                <Switch
                  checked={notifications.pushNotifications}
                  onCheckedChange={(checked) =>
                    setNotifications({
                      ...notifications,
                      pushNotifications: checked,
                    })
                  }
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="billing" className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="mb-6 text-lg font-semibold text-card-foreground">
                Current Plan
              </h3>
              <div className="flex items-center justify-between rounded-lg bg-primary/10 p-4">
                <div>
                  <p className="font-semibold text-card-foreground">Free Plan</p>
                  <p className="text-sm text-muted-foreground">
                    Track up to 20 subscriptions
                  </p>
                </div>
                <Button>Upgrade to Pro</Button>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="mb-6 text-lg font-semibold text-card-foreground">
                Payment Methods
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="flex items-center gap-4">
                    <CreditCard className="h-6 w-6 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-card-foreground">
                        Visa ending in 4242
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Expires 12/2027
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                </div>
              </div>
              <Button variant="outline" className="mt-4">
                Add Payment Method
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="data" className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="mb-6 text-lg font-semibold text-card-foreground">
                Export Data
              </h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Download all your subscription data in various formats
              </p>
              <div className="flex gap-3">
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export CSV
                </Button>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export PDF
                </Button>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-start gap-4">
                <Shield className="mt-1 h-6 w-6 text-primary" />
                <div>
                  <h3 className="text-lg font-semibold text-card-foreground">
                    Data Security
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Your data is encrypted and stored securely. We never share
                    your information with third parties.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-destructive/50 bg-destructive/5 p-6">
              <h3 className="mb-2 text-lg font-semibold text-destructive">
                Danger Zone
              </h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Permanently delete your account and all associated data
              </p>
              <Button variant="destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete Account
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  )
}
