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
