export interface ISubscription {

    business_id: string;

    amount: number;
  
    fullname: string;
  
    email: string;
  
    reference_id: string;
  
    access_code: string;
  
    status: number;
  
    created_at: Date;

    expires: string;

    expired: boolean;

}