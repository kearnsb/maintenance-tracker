import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'WORK_ORDER' })
export class WorkRequest {
  @PrimaryGeneratedColumn({ name: 'WORK_ORDER_ID' })
  work_order_id: number;

  @Column({ name: 'FACILITY_ID' })
  facility_id: number;

  @Column({ name: 'EMPLOYEE_ID' })
  employee_id: number;

  @Column({ name: 'STATUS' })
  status: string;

  @Column({ name: 'DESCRIPTION'})
  description: string;
  
  @Column({
    name: 'CREATED_AT',
    type: 'timestamp',
    default: () => 'SYSDATE',
    insert: false
  })
  created_at: Date;

  @Column({
    name: 'COMPLETED_AT', 
    type: 'timestamp', 
    nullable: true })
  completed_at?: Date | null;

}