export type IsoDateTimeString = string;

export interface UserDocument {
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  createdAt: IsoDateTimeString;
  updatedAt: IsoDateTimeString;
}

export interface UserMemoDocument {
  text: string;
  updatedAt: IsoDateTimeString;
}
