import { ITbgsc, ITbk, ITblcn, ITbntn, ITbtt, ITtscmn, ITttn } from "@/features";
import { TypeNotification } from "../constants/Another";

export type NotificationItem =
  | (ITbntn & {LoaiThongBao: TypeNotification.TBNTN})
  | (ITbtt & {LoaiThongBao: TypeNotification.TBTT})
  | (ITttn & {LoaiThongBao: TypeNotification.TTTN})
  | (ITtscmn & {LoaiThongBao: TypeNotification.TTSCMN})
  | (ITblcn & {LoaiThongBao: TypeNotification.TBLCN})
  | (ITbgsc & {LoaiThongBao: TypeNotification.TBGCS})
  | (ITbk & {LoaiThongBao: TypeNotification.TBK});
