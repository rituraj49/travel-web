export interface Guest {
    tid: number;
    title: 'MR' | 'MRS' | 'MS' | 'DR';
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
}

export interface TravelAgent {
    contact: {
        email: string;
    };
}

export interface GuestReference {
    guestReference: string;
}

export interface RoomAssociation {
    guestReferences: GuestReference[];
    hotelOfferId: string;
}

export interface PaymentCardInfo {
    vendorCode: 'VI' | 'MC' | 'AX' | 'DC';
    cardNumber: string;
    expiryDate: string; // Format: YYYY-MM
    holderName: string;
}

export interface PaymentCard {
    paymentCardInfo: PaymentCardInfo;
}

export interface Payment {
    method: 'CREDIT_CARD';
    paymentCard: PaymentCard;
}

export interface HotelBookingData {
    type: 'hotel-order';
    guests: Guest[];
    travelAgent: TravelAgent;
    roomAssociations: RoomAssociation[];
    payment: Payment;
}

export interface HotelBookingRequest {
    data: HotelBookingData;
}
