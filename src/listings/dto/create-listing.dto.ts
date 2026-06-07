// create-listing.dto.ts

import {
  IsInt,
  IsNumber,
  IsPositive,
} from 'class-validator';

export class CreateListingDto {
  @IsInt()
  nftId: number;

  @IsInt()
  sellerId: number;

  @IsNumber()
  @IsPositive()
  price: number;
}