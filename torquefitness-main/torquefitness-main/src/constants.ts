import { BranchInfo, Trainer, Program } from './types';

export const BRANCHES: Record<'Baghajatin' | 'Jadavpur', BranchInfo> = {
  Baghajatin: {
    name: 'TORQUE FITNESS (BAGHAJATIN)',
    address: '123 Garia Main Road, Near Metro Station, Kolkata - 700084',
    phone: '+91 877 752 9814',
    secondaryPhone: '+91 9330162065',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3686.123456789!2d88.37!3d22.47!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDI4JzEyLjAiTiA4OMKwMjInMTIuMCJF!5e0!3m2!1sen!2sin!4v1234567890',
    instagram: 'https://www.instagram.com/torquefitness1.0?igsh=NmJrb3EwcXQxaHA0'
  },
  Jadavpur: {
    name: 'Torque Fitness 2.0(Jadavpur)',
    address: '45 Jadavpur Central Road, Near 8B Bus Stand, Kolkata - 700032',
    phone: '+91 877 752 9814',
    secondaryPhone: '+91 9330162065',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3685.123456789!2d88.36!3d22.49!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDI5JzEyLjAiTiA4OMKwMjEnMTIuMCJF!5e0!3m2!1sen!2sin!4v1234567890',
    instagram: 'https://share.google/ElTZ0IwPWvECDsEHf'
  }
};

export const TRAINERS: Trainer[] = [
  {
    name: 'Vikram Singh',
    role: 'Head Strength Coach',
    bio: '10+ years experience in powerlifting and athletic performance.',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=400&h=500'
  },
  {
    name: 'Anjali Das',
    role: 'HIIT Specialist',
    bio: 'Certified CrossFit Level 2 trainer focusing on metabolic conditioning.',
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d17a12?auto=format&fit=crop&w=400&h=500'
  },
  {
    name: 'Rahul Mehta',
    role: 'CrossFit Coach',
    bio: 'Specializes in Olympic lifting and gymnastics.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=400&h=500'
  },
  {
    name: 'Sonia Roy',
    role: 'Nutritionist & PT',
    bio: 'Helping clients bridge the gap between training and recovery.',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=400&h=500'
  },
  {
    name: 'Amit Kumar',
    role: 'Bodybuilding Expert',
    bio: 'Former state-level competitor with a focus on hypertrophy.',
    image: 'https://images.unsplash.com/photo-149175235542e-00a629174c16?auto=format&fit=crop&w=400&h=500'
  }
];

export const PROGRAMS: Program[] = [
  {
    id: 'strength',
    title: 'Strength & Power',
    description: 'Master the big lifts. Our strength program is designed for those who want to move heavy weight and build a solid foundation.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'hiit',
    title: 'HIIT & Burn',
    description: 'High-intensity interval training that pushes your heart rate and incinerates fat. Perfect for efficiency and endurance.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'crossfit',
    title: 'CrossFit Elite',
    description: 'The ultimate test of fitness. Constantly varied functional movements performed at high intensity.',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800&q=80'
  }
];
