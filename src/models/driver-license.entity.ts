import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn } from "typeorm";

@Entity({ name: 'driver_license'})
export class DriverLicense {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ name: 'issue_date', type: 'date' })
  issueDate: Date;

  @Column({ name: 'end_date', type: 'date'})
  endDate: Date;

  @Column({ name: 'license_number', unique: true })
  licenseNumber: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}