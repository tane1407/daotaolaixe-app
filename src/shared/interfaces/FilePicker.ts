interface IFilePicker {
  id: string;
  convertibleToMimeTypes: any;
  error: any;
  hasRequestedType: boolean;
  isVirtual: boolean;
  name: string;
  nativeType: string;
  size: number;
  type: string;
  uri: string;
  base64?: string;
}
