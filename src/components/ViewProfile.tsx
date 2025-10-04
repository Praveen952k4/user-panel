
import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { User, Phone, Mail, MapPin, Edit3, Save, X, Package } from 'lucide-react';

interface ViewProfileProps {
  isOpen: boolean;
  onClose: () => void;
}

const ViewProfile: React.FC<ViewProfileProps> = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'orders'>('profile');
  const [editData, setEditData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    address: 'Bangalore Urban, Karnataka'
  });

  if (!user) return null;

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
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl p-0 bg-gradient-to-br from-background via-primary/5 to-secondary/5 border border-border shadow-2xl max-h-[95vh] overflow-hidden">
        <DialogHeader className="p-4 sm:p-6 pb-0">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <Avatar className="h-16 w-16 sm:h-20 sm:w-20 ring-4 ring-primary/20 shadow-lg">
                <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white text-xl sm:text-2xl font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <DialogTitle className="text-xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {user.name}
                </DialogTitle>
                <DialogDescription className="text-sm sm:text-lg text-muted-foreground mt-1">
                  Customer Profile
                </DialogDescription>
                <Badge variant="secondary" className="mt-2 bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border-green-300">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                  Active
                </Badge>
              </div>
            </div>
            {activeTab === 'profile' && (
              <Button
                variant={isEditing ? "destructive" : "outline"}
                size="sm"
                onClick={isEditing ? handleCancel : () => setIsEditing(true)}
                className="hover:scale-105 transition-transform duration-200 w-full sm:w-auto"
              >
                {isEditing ? <X className="h-4 w-4 mr-2" /> : <Edit3 className="h-4 w-4 mr-2" />}
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </Button>
            )}
          </div>
          
          {/* Tab Navigation */}
          <div className="flex gap-4 mt-4 border-b border-border">
            <button
              onClick={() => setActiveTab('profile')}
              className={`pb-2 px-1 border-b-2 transition-colors text-sm sm:text-base ${
                activeTab === 'profile'
                  ? 'border-primary text-primary font-medium'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              Profile
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`pb-2 px-1 border-b-2 transition-colors text-sm sm:text-base ${
                activeTab === 'orders'
                  ? 'border-primary text-primary font-medium'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              Order History
            </button>
          </div>
        </DialogHeader>
        
        <ScrollArea className="flex-1 p-4 sm:p-6 pt-4">
          <div className="space-y-4 sm:space-y-6 h-full">
            {activeTab === 'profile' ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                <Card className="group hover:shadow-xl transition-all duration-300 hover:scale-[1.02] border-border hover:border-primary/30">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center text-base sm:text-lg text-foreground">
                      <User className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-primary" />
                      Personal Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-sm text-muted-foreground">Full Name</Label>
                      {isEditing ? (
                        <Input
                          value={editData.name}
                          onChange={(e) => setEditData({...editData, name: e.target.value})}
                          className="mt-1"
                        />
                      ) : (
                        <p className="font-medium text-foreground">{user.name}</p>
                      )}
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">User ID</Label>
                      <p className="font-mono text-sm bg-muted px-2 py-1 rounded mt-1">{user.id}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Member Since</Label>
                      <p className="font-medium text-foreground">January 2024</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="group hover:shadow-xl transition-all duration-300 hover:scale-[1.02] border-border hover:border-primary/30">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center text-base sm:text-lg text-foreground">
                      <Phone className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-primary" />
                      Contact Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-sm text-muted-foreground">Mobile Number</Label>
                      {isEditing ? (
                        <Input
                          value={editData.phone}
                          onChange={(e) => setEditData({...editData, phone: e.target.value})}
                          className="mt-1"
                        />
                      ) : (
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-foreground">{user.phone}</p>
                          <Badge variant="outline" className="text-xs text-green-600 border-green-600">Verified</Badge>
                        </div>
                      )}
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Email (Optional)</Label>
                      {isEditing ? (
                        <Input
                          value={editData.email}
                          onChange={(e) => setEditData({...editData, email: e.target.value})}
                          placeholder="Enter email address"
                          className="mt-1"
                        />
                      ) : (
                        <p className="font-medium text-foreground">{user.email || 'Not provided'}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>

                <Card className="lg:col-span-2 group hover:shadow-xl transition-all duration-300 hover:scale-[1.02] border-border hover:border-primary/30">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center text-base sm:text-lg text-foreground">
                      <MapPin className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-primary" />
                      Address Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-sm text-muted-foreground">Address</Label>
                      {isEditing ? (
                        <Input
                          value={editData.address}
                          onChange={(e) => setEditData({...editData, address: e.target.value})}
                          className="mt-1"
                        />
                      ) : (
                        <p className="font-medium text-foreground">{editData.address}</p>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm text-muted-foreground">District</Label>
                        <p className="font-medium text-foreground">Bangalore Urban</p>
                      </div>
                      <div>
                        <Label className="text-sm text-muted-foreground">State</Label>
                        <p className="font-medium text-foreground">Karnataka</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Recent Orders</h3>
                <div className="space-y-3">
                  <Card className="p-4 hover:shadow-md transition-shadow">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
                      <div className="flex-1">
                        <p className="font-medium text-foreground">Order #ORD2024001</p>
                        <p className="text-sm text-muted-foreground">3 items • ₹1,250</p>
                        <p className="text-xs text-muted-foreground">Ordered on Nov 15, 2024</p>
                      </div>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        Delivered
                      </Badge>
                    </div>
                    <div className="mt-3 flex flex-col sm:flex-row items-start sm:items-center gap-2">
                      <Button variant="outline" size="sm" className="w-full sm:w-auto">View Details</Button>
                      <Button variant="outline" size="sm" className="w-full sm:w-auto">Reorder</Button>
                    </div>
                  </Card>

                  <Card className="p-4 hover:shadow-md transition-shadow">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
                      <div className="flex-1">
                        <p className="font-medium text-foreground">Order #ORD2024002</p>
                        <p className="text-sm text-muted-foreground">5 items • ₹2,100</p>
                        <p className="text-xs text-muted-foreground">Ordered on Oct 28, 2024</p>
                      </div>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        Processing
                      </Badge>
                    </div>
                    <div className="mt-3 flex flex-col sm:flex-row items-start sm:items-center gap-2">
                      <Button variant="outline" size="sm" className="w-full sm:w-auto">Track Order</Button>
                      <Button variant="outline" size="sm" className="text-destructive hover:text-destructive w-full sm:w-auto">Cancel</Button>
                    </div>
                  </Card>

                  <Card className="p-4 hover:shadow-md transition-shadow">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
                      <div className="flex-1">
                        <p className="font-medium text-foreground">Order #ORD2024003</p>
                        <p className="text-sm text-muted-foreground">2 items • ₹850</p>
                        <p className="text-xs text-muted-foreground">Ordered on Oct 12, 2024</p>
                      </div>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        Delivered
                      </Badge>
                    </div>
                    <div className="mt-3 flex flex-col sm:flex-row items-start sm:items-center gap-2">
                      <Button variant="outline" size="sm" className="w-full sm:w-auto">View Details</Button>
                      <Button variant="outline" size="sm" className="w-full sm:w-auto">Write Review</Button>
                    </div>
                  </Card>
                </div>
              </div>
            )}

            {isEditing && activeTab === 'profile' && (
              <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3 pt-4 border-t border-border sticky bottom-0 bg-background/95 backdrop-blur">
                <Button
                  variant="outline"
                  onClick={handleCancel}
                  className="hover:scale-105 transition-transform duration-200 w-full sm:w-auto"
                >
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
                <Button
                  onClick={handleSave}
                  className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white hover:scale-105 transition-all duration-200 w-full sm:w-auto"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default ViewProfile;
