export class ButtonResponseDto {
  buttonID: number;
  buttonMask: string;
  buttonName: string;
  maskCategory: string;
  position: number;
  enabledDays: string;
  untilDate: Date;
  specificDate: Date;
  fromDate: Date;
  isEnabled: number;
  userCreate: number;
  createdAt: Date;
  updatedAt: Date;
}

export class SubChannelDto {
  maskSubChannel: string;
  price: number;
  points: number;
  isEnabled: number;
}

export class ProductDto {
  maskProduct: string;
  quantity: number;
  screen: number;
}

export class ButtonWithDetailsDto extends ButtonResponseDto {
  subchannels?: SubChannelDto[];
  products?: ProductDto[];
}
