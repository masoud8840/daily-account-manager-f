export interface IUser {
  _id?: string;
  fullname: string | null;
  dailyShare: EDailyShare | null;
  balance: number | null;
}

enum EDailyShare {
  half,
  full,
}

export interface IRequest<T> {
  message: {
    title: string;
    message: string;
  };
  data: T;
}

export interface IWithdrawal {
  _id?: string;
  to: string | null;
  amount: number | null;
  from: IUser | null;
  createdAt: string | null;
}

export interface IInvoice {
  amount: number | null;
  createdAt: string | null;
  shares: null | string[];
}
