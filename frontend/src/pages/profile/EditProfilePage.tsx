import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../redux/store';
import { updateUser } from '../../redux/authSlice';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../../components/ui/Card';
import { Input } from '../../components/forms/Input';
import { Button } from '../../components/ui/Button';
import { Avatar } from '../../components/ui/Avatar';
import { mockAuthApi } from '../../services/api';
import {
  User,
  Mail,
  Phone,
  Building2,
  Upload,
  Save,
  X,
  CheckCircle2,
  Camera,
} from 'lucide-react';
import { useToast } from '../../hooks/useToast';

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
];

export const EditProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { notify } = useToast();
  const user = useSelector((state: RootState) => state.auth.user);

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [phoneNumber, setPhoneNumber] = useState(user?.phoneNumber || '');
  const [department, setDepartment] = useState(user?.department || 'Executive Operations');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || PRESET_AVATARS[0]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      notify('Validation Error', 'Full Name cannot be empty.', 'error');
      return;
    }

    setIsLoading(true);

    try {
      const updatedData = {
        fullName,
        phoneNumber,
        department,
        avatarUrl,
      };

      const res = await mockAuthApi.updateProfile(updatedData);
      dispatch(updateUser(res.data.user as any));
      notify('Profile Saved!', res.data.message || 'Your account details have been updated.', 'success');
      navigate('/profile');
    } catch (err: any) {
      notify('Update Failed', err.message || 'Could not save profile changes.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5 text-blue-400" />
            Edit Profile Credentials
          </CardTitle>
          <CardDescription>Update your active account information and visual avatar</CardDescription>
        </CardHeader>

        <form onSubmit={handleSave}>
          <CardContent className="flex flex-col gap-6">
            {/* Avatar Upload Section */}
            <div className="flex flex-col gap-3 p-4 rounded-2xl bg-zinc-900 border border-white/5">
              <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                Profile Avatar Picture
              </label>

              <div className="flex items-center gap-5">
                <div className="relative group">
                  <Avatar src={avatarUrl} name={fullName} size="xl" />
                  <div className="absolute inset-0 bg-black/60 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-xs text-zinc-400">Select preset avatar or upload custom URL:</span>
                  <div className="flex items-center gap-2">
                    {PRESET_AVATARS.map((url, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setAvatarUrl(url)}
                        className={`w-9 h-9 rounded-full overflow-hidden border-2 transition-all ${
                          avatarUrl === url ? 'border-blue-500 scale-110' : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={url} alt="preset" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <Input
                label="Custom Avatar URL"
                type="text"
                placeholder="https://images.unsplash.com/photo-..."
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                startIcon={<Upload className="w-4 h-4" />}
              />
            </div>

            {/* Editable Form Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                startIcon={<User className="w-4 h-4" />}
                required
              />

              <Input
                label="Work Email (Read Only)"
                type="email"
                value={user?.email || ''}
                disabled
                startIcon={<Mail className="w-4 h-4" />}
                helperText="Email changes require administrative security reset."
              />

              <Input
                label="Phone Number"
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                startIcon={<Phone className="w-4 h-4" />}
              />

              <Input
                label="Department / Unit"
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                startIcon={<Building2 className="w-4 h-4" />}
              />
            </div>
          </CardContent>

          <CardFooter className="flex items-center justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              size="md"
              leftIcon={<X className="w-4 h-4" />}
              onClick={() => navigate('/profile')}
              disabled={isLoading}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={isLoading}
              leftIcon={<Save className="w-4 h-4" />}
            >
              Save Profile Changes
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};
