// update-listing.dto.ts

import { IsEnum, IsNumber, IsOptional, IsPositive } from 'class-validator';

import { ListingStatus } from '@prisma/client';

export class UpdateListingDto {
  @IsOptional()
  @IsNumber()
  @IsPositive()
  price?: number;

  @IsOptional()
  @IsEnum(ListingStatus)
  status?: ListingStatus;
}
