import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { User, Phone, Mail, MapPin, Edit3, Save, X, Package, Download, Truck, Clock, CheckCircle } from 'lucide-react';

interface ProfileTabsProps {
  isOpen: boolean;
  onClose: () => void;
}

const ProfileTabs: React.FC<ProfileTabsProps> = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    address: 'Bangalore Urban, Karnataka'
  });

  if (!user) return null;

  const mockCurrentOrders = [
    {
      id: 'ORD2024004',
      date: '2024-11-20',
      items: 5,
      total: 2100,
      status: 'processing',
      expectedDelivery: '2024-11-25',
      trackingId: 'TRK123456789'
    },
    {
      id: 'ORD2024005',
      date: '2024-11-18',
      items: 3,
      total: 1450,
      status: 'shipped',
      expectedDelivery: '2024-11-22',
      trackingId: 'TRK987654321'
    }
  ];

  const mockOldOrders = [
    {
      id: 'ORD2024001',
      date: '2024-11-15',
      items: 3,
      total: 1250,
      status: 'delivered',
      deliveredOn: '2024-11-18'
    },
    {
      id: 'ORD2024002',
      date: '2024-10-28',
      items: 5,
      total: 2100,
      status: 'delivered',
      deliveredOn: '2024-11-02'
    },
    {
      id: 'ORD2024003',
      date: '2024-10-12',
      items: 2,
      total: 850,
      status: 'delivered',
      deliveredOn: '2024-10-15'
    }
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(price);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'processing': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'shipped': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'delivered': return 'bg-green-100 text-green-700 border-green-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'processing': return <Clock className="h-3 w-3" />;
      case 'shipped': return <Truck className="h-3 w-3" />;
      case 'delivered': return <CheckCircle className="h-3 w-3" />;
      default: return <Package className="h-3 w-3" />;
    }
  };

  const handleSave = () => {
    console.log('Saving user data:', editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      name: user?.name || '',
      phone: user?.phone || '',
      email: user?.email || '',
      address: 'Bangalore Urban, Karnataka'
    });
    setIsEditing(false);
  };

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-hidden">
      {/* Mobile-optimized header */}
      <div className="border-b bg-white px-4 py-3 flex items-center justify-between">
        <h1 className="text-lg font-semibold">Profile</h1>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Scrollable content area */}
      <ScrollArea className="h-[calc(100vh-64px)]">
        <div className="p-4 space-y-6">
          {/* Profile header - mobile optimized */}
          <div className="flex flex-col items-center space-y-4 text-center">
            <Avatar className="h-20 w-20 ring-4 ring-primary/20">
              <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white text-2xl font-bold">
                {user.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-bold text-foreground">{user.name}</h2>
              <p className="text-sm text-muted-foreground">Customer Profile</p>
              <Badge variant="secondary" className="mt-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                Active
              </Badge>
            </div>
          </div>

          {/* Tabs - mobile optimized */}
          <Tabs defaultValue="personal" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-muted p-1 rounded-lg mb-6">
              <TabsTrigger 
                value="personal" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg data-[state=active]:font-bold transition-all duration-200 rounded-md py-2 px-2 text-xs sm:text-sm"
              >
                Personal
              </TabsTrigger>
              <TabsTrigger 
                value="current" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg data-[state=active]:font-bold transition-all duration-200 rounded-md py-2 px-2 text-xs sm:text-sm"
              >
                Current
              </TabsTrigger>
              <TabsTrigger 
                value="history" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg data-[state=active]:font-bold transition-all duration-200 rounded-md py-2 px-2 text-xs sm:text-sm"
              >
                History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="personal">
              <Card className="shadow-sm border">
                <CardHeader className="pb-4">
                  <div className="flex flex-col space-y-4">
                    <CardTitle className="flex items-center text-lg">
                      <User className="h-5 w-5 mr-2 text-primary" />
                      Personal Information
                    </CardTitle>
                    <Button
                      variant={isEditing ? "destructive" : "outline"}
                      size="sm"
                      onClick={isEditing ? handleCancel : () => setIsEditing(true)}
                      className="w-full sm:w-auto"
                    >
                      {isEditing ? <X className="h-4 w-4 mr-2" /> : <Edit3 className="h-4 w-4 mr-2" />}
                      {isEditing ? 'Cancel' : 'Edit'}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium flex items-center gap-2">
                        <User className="h-4 w-4" />
                        Full Name
                      </Label>
                      {isEditing ? (
                        <Input
                          value={editData.name}
                          onChange={(e) => setEditData({...editData, name: e.target.value})}
                          className="w-full"
                        />
                      ) : (
                        <div className="w-full p-3 bg-muted/50 rounded-md font-medium">
                          {user.name}
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        Phone Number
                      </Label>
                      {isEditing ? (
                        <Input
                          value={editData.phone}
                          onChange={(e) => setEditData({...editData, phone: e.target.value})}
                          className="w-full"
                        />
                      ) : (
                        <div className="w-full p-3 bg-muted/50 rounded-md">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{user.phone}</span>
                            <Badge variant="outline" className="text-xs text-green-600 border-green-600">
                              Verified
                            </Badge>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        Email
                      </Label>
                      {isEditing ? (
                        <Input
                          value={editData.email}
                          onChange={(e) => setEditData({...editData, email: e.target.value})}
                          placeholder="Enter email address"
                          className="w-full"
                        />
                      ) : (
                        <div className="w-full p-3 bg-muted/50 rounded-md font-medium">
                          {user.email || 'Not provided'}
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        Address
                      </Label>
                      {isEditing ? (
                        <Input
                          value={editData.address}
                          onChange={(e) => setEditData({...editData, address: e.target.value})}
                          className="w-full"
                        />
                      ) : (
                        <div className="w-full p-3 bg-muted/50 rounded-md font-medium">
                          {editData.address}
                        </div>
                      )}
                    </div>
                  </div>

                  {isEditing && (
                    <div className="flex flex-col space-y-3 pt-6 border-t">
                      <Button onClick={handleSave} className="w-full">
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </Button>
                      <Button variant="outline" onClick={handleCancel} className="w-full">
                        Cancel
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="current">
              <div className="space-y-4">
                {mockCurrentOrders.map((order) => (
                  <Card key={order.id} className="border-l-4 border-l-primary shadow-sm">
                    <CardContent className="p-4">
                      <div className="space-y-4">
                        <div className="flex flex-col space-y-2">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold text-base">{order.id}</h3>
                            <Badge className={getStatusColor(order.status)}>
                              {getStatusIcon(order.status)}
                              <span className="ml-1 capitalize">{order.status}</span>
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {order.items} items • {formatPrice(order.total)}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Ordered: {new Date(order.date).toLocaleDateString()}
                          </p>
                        </div>

                        <div className="bg-muted/50 p-3 rounded-lg">
                          <p className="text-sm font-medium">
                            Expected Delivery: {new Date(order.expectedDelivery).toLocaleDateString()}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Tracking ID: {order.trackingId}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <Button variant="outline" size="sm" className="w-full">
                            <Truck className="h-4 w-4 mr-2" />
                            Track Order
                          </Button>
                          {order.status === 'processing' && (
                            <Button variant="outline" size="sm" className="w-full text-destructive hover:text-destructive">
                              Cancel Order
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="history">
              <div className="space-y-4">
                {mockOldOrders.map((order) => (
                  <Card key={order.id} className="shadow-sm">
                    <CardContent className="p-4">
                      <div className="space-y-4">
                        <div className="flex flex-col space-y-2">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold text-base">{order.id}</h3>
                            <Badge className={getStatusColor(order.status)}>
                              {getStatusIcon(order.status)}
                              <span className="ml-1 capitalize">{order.status}</span>
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {order.items} items • {formatPrice(order.total)}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Ordered: {new Date(order.date).toLocaleDateString()}
                          </p>
                          <p className="text-xs text-green-600 font-medium">
                            Delivered: {new Date(order.deliveredOn).toLocaleDateString()}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <Button variant="outline" size="sm" className="w-full">
                            <Download className="h-4 w-4 mr-2" />
                            Download Invoice
                          </Button>
                          <Button variant="outline" size="sm" className="w-full">
                            Reorder
                          </Button>
                          <Button variant="outline" size="sm" className="w-full">
                            Write Review
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </ScrollArea>
    </div>
  );
};

export default ProfileTabs;
