import { 
  Target, Heart, Briefcase, Users, User, DollarSign, BookOpen, Grid3X3
} from 'lucide-react';

export const categories = [
    { id: 'Все', label: 'Все', icon: Grid3X3 },
    { id: 'Health', label: 'Здоровье', icon: Heart },
    { id: 'Career', label: 'Карьера', icon: Briefcase },
    { id: 'Family', label: 'Семья', icon: Users },
    { id: 'Personal', label: 'Личное', icon: User },
    { id: 'Finance', label: 'Финансы', icon: DollarSign },
    { id: 'Education', label: 'Образование', icon: BookOpen },
  ];