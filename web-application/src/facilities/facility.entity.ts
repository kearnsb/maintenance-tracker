import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'FACILITY' })
export class Facility {
  @PrimaryGeneratedColumn({ name: 'FACILITY_ID' })
  facility_id: number;

  @Column({ name: 'NAME' })
  name: string;
}
