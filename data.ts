
import { Category, Listing } from './types';

export const CATEGORIES: Category[] = [
  { id: 'hospital', name: 'Hospital', icon: '🏥', color: 'bg-red-50' },
  { id: 'doctors', name: 'Doctors', icon: '👨‍⚕️', color: 'bg-blue-50' },
  { id: 'bus', name: 'Bus', icon: '🚌', color: 'bg-yellow-50' },
  { id: 'auto', name: 'Auto', icon: '🛺', color: 'bg-orange-50' },
  { id: 'numbers', name: 'PPT Number', icon: '📞', color: 'bg-green-50' },
  { id: 'jobs', name: 'PPT Jobs', icon: '💼', color: 'bg-purple-50' },
  { id: 'marriage', name: 'Marriage Hall', icon: '💍', color: 'bg-pink-50' },
  { id: 'whatsapp', name: 'WA Group', icon: '💬', color: 'bg-emerald-50' },
  { id: 'shops', name: 'Shops', icon: '🛍️', color: 'bg-green-100' },
  { id: 'hotels', name: 'Hotels', icon: '🏨', color: 'bg-yellow-100' },
  { id: 'services', name: 'Services', icon: '🛠️', color: 'bg-purple-100' },
  { id: 'schools', name: 'Education', icon: '🎓', color: 'bg-indigo-100' },
];

export const LISTINGS: Listing[] = [
  {
    id: '1',
    name: 'Dr. Ramesh Kumar',
    category: 'doctors',
    phone: '9876543210',
    address: 'Main Road, Near Bus Stand, Pallapatti',
    verified: true,
    rating: 4.8,
    description: 'Senior General Physician with 15+ years of experience.'
  },
  {
    id: '2',
    name: 'Modern Supermarket',
    category: 'shops',
    phone: '9876543211',
    address: 'K.P. Road, Pallapatti',
    verified: true,
    rating: 4.5,
    description: 'All your daily essentials under one roof.'
  },
  {
    id: '3',
    name: 'Hotel Grand Residency',
    category: 'hotels',
    phone: '9876543212',
    address: 'East Street, Pallapatti',
    verified: true,
    rating: 4.2,
    description: 'Comfortable stay and delicious local cuisine.'
  },
  {
    id: '4',
    name: 'City Electricians',
    category: 'services',
    phone: '9876543213',
    address: 'West Gate, Pallapatti',
    verified: false,
    rating: 3.9,
    description: 'Expert wiring and appliance repairs.'
  }
];
