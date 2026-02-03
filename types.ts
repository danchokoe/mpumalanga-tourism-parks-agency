export interface Reserve {
  id: string;
  name: string;
  description: string;
  facilities: string[];
  imageUrl: string;
  category: 'Nature Reserve' | 'Canyon' | 'Dam';
  status: 'Open' | 'Renovations' | 'Closed';
}

export interface NavItem {
  label: string;
  id: ViewState;
}

export type ViewState = 
  | 'home' 
  | 'reserves' 
  | 'activities' 
  | 'corporate' 
  | 'contact' 
  | 'about' 
  | 'tenders' 
  | 'guides' 
  | 'events' 
  | 'media'
  | 'conventions'
  | 'get-listed'
  | 'gallery'
  | 'tariffs';

export interface BookingData {
  location: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  accommodationType?: string;
}