"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ShoppingCart,
  TrendingDown,
  Package,
  Bell,
  Settings,
  Users,
  Award,
  Calendar,
  Euro
} from "lucide-react"
import { formatPrice, formatDate } from "@/lib/utils"

export default function DashboardPage() {
  const userStats = {
    totalOrders: 12,
    totalSavings: 287.50,
    currentMonth: {
      orders: 3,
      savings: 45.30
    },
    subscription: "Premium"
  }

  const recentOrders = [
    {
      id: "1",
      orderNumber: "MSD-2024-001",
      date: new Date("2024-01-15"),
      total: 127.45,
      savings: 18.30,
      status: "delivered",
      items: 15
    },
    {
      id: "2",
      orderNumber: "MSD-2024-002",
      date: new Date("2024-01-22"),
      total: 89.20,
      savings: 12.80,
      status: "delivered",
      items: 10
    },
    {
      id: "3",
      orderNumber: "MSD-2024-003",
      date: new Date("2024-01-28"),
      total: 156.80,
      savings: 24.60,
      status: "in_transit",
      items: 22
    }
  ]

  const notifications = [
    {
      id: "1",
      type: "promo",
      title: "Promotion sur le lait demi-écrémé",
      message: "Votre produit favori est à -25% chez Colruyt cette semaine !",
      date: new Date("2024-01-29"),
      read: false
    },
    {
      id: "2",
      type: "delivery",
      title: "Commande livrée",
      message: "Votre commande MSD-2024-003 a été livrée avec succès.",
      date: new Date("2024-01-28"),
      read: true
    }
  ]

  const referralStats = {
    code: "SOPHIE2024",
    referrals: 3,
    credits: 15.00
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold">Tableau de bord</h1>
              <p className="text-muted-foreground">Bienvenue, Sophie ! 👋</p>
            </div>
            <Button variant="outline">
              <Settings className="mr-2 h-4 w-4" />
              Paramètres
            </Button>
          </div>

          {/* Stats cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total commandes</p>
                    <h3 className="text-3xl font-bold mt-2">{userStats.totalOrders}</h3>
                  </div>
                  <div className="bg-primary/10 p-3 rounded-full">
                    <ShoppingCart className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-green-700">Économies totales</p>
                    <h3 className="text-3xl font-bold text-green-600 mt-2">
                      {formatPrice(userStats.totalSavings)}
                    </h3>
                  </div>
                  <div className="bg-green-100 p-3 rounded-full">
                    <TrendingDown className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Ce mois-ci</p>
                    <h3 className="text-3xl font-bold mt-2">
                      {userStats.currentMonth.orders}
                    </h3>
                    <p className="text-xs text-green-600 mt-1">
                      -{formatPrice(userStats.currentMonth.savings)} économisés
                    </p>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-full">
                    <Calendar className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-primary text-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/90">Abonnement</p>
                    <h3 className="text-2xl font-bold mt-2">Premium</h3>
                    <p className="text-xs text-white/80 mt-1">
                      Actif jusqu'au 15/02/2024
                    </p>
                  </div>
                  <div className="bg-white/20 p-3 rounded-full">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main content */}
          <Tabs defaultValue="orders" className="space-y-6">
            <TabsList>
              <TabsTrigger value="orders">
                <Package className="mr-2 h-4 w-4" />
                Mes commandes
              </TabsTrigger>
              <TabsTrigger value="notifications">
                <Bell className="mr-2 h-4 w-4" />
                Notifications
                <Badge variant="destructive" className="ml-2">2</Badge>
              </TabsTrigger>
              <TabsTrigger value="referral">
                <Users className="mr-2 h-4 w-4" />
                Parrainage
              </TabsTrigger>
            </TabsList>

            {/* Orders tab */}
            <TabsContent value="orders">
              <Card>
                <CardHeader>
                  <CardTitle>Commandes récentes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentOrders.map((order) => (
                      <div key={order.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h4 className="font-semibold">{order.orderNumber}</h4>
                            <p className="text-sm text-muted-foreground">
                              {formatDate(order.date)} • {order.items} articles
                            </p>
                          </div>
                          <Badge
                            variant={order.status === 'delivered' ? 'success' : 'default'}
                          >
                            {order.status === 'delivered' ? 'Livrée' : 'En cours'}
                          </Badge>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div>
                              <p className="text-sm text-muted-foreground">Total</p>
                              <p className="font-bold">{formatPrice(order.total)}</p>
                            </div>
                            <div>
                              <p className="text-sm text-green-700">Économies</p>
                              <p className="font-bold text-green-600">
                                -{formatPrice(order.savings)}
                              </p>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">
                            Voir détails
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notifications tab */}
            <TabsContent value="notifications">
              <Card>
                <CardHeader>
                  <CardTitle>Notifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`border rounded-lg p-4 ${
                          !notif.read ? 'bg-blue-50 border-blue-200' : ''
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{notif.title}</h4>
                            <p className="text-sm text-muted-foreground mb-2">
                              {notif.message}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {formatDate(notif.date)}
                            </p>
                          </div>
                          {!notif.read && (
                            <Badge variant="default">Nouveau</Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Referral tab */}
            <TabsContent value="referral">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Votre code de parrainage</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-100 border-2 border-dashed rounded-lg p-6 text-center">
                      <p className="text-sm text-muted-foreground mb-2">
                        Partagez ce code avec vos amis
                      </p>
                      <div className="text-3xl font-bold tracking-wider mb-4">
                        {referralStats.code}
                      </div>
                      <Button className="w-full">
                        Copier le code
                      </Button>
                    </div>

                    <div className="mt-6 space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Parrainages réussis</span>
                        <span className="font-bold">{referralStats.referrals}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Crédits gagnés</span>
                        <span className="font-bold text-green-600">
                          {formatPrice(referralStats.credits)}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-success text-white">
                  <CardHeader>
                    <CardTitle className="text-white">Comment ça marche ?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex gap-3">
                        <div className="bg-white/20 rounded-full h-8 w-8 flex items-center justify-center shrink-0">
                          1
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1">Partagez votre code</h4>
                          <p className="text-sm text-white/90">
                            Envoyez-le à vos amis et famille
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="bg-white/20 rounded-full h-8 w-8 flex items-center justify-center shrink-0">
                          2
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1">Ils s'inscrivent</h4>
                          <p className="text-sm text-white/90">
                            Et passent leur première commande
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="bg-white/20 rounded-full h-8 w-8 flex items-center justify-center shrink-0">
                          3
                        </div>
                        <div>
                          <h4 className="font-semibold mb-1">Vous gagnez 5€</h4>
                          <p className="text-sm text-white/90">
                            Chacun en crédit sur votre compte
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  )
}
