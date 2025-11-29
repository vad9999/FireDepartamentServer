import { Entity, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, PrimaryColumn } from "typeorm";

@Entity({ name: 'license_category'})
export class LicenseCategory {
  @PrimaryColumn({ name: 'driver_license_id'})
  driverLicenseId: number;

  @PrimaryColumn({ name: 'category_id'})
  categoryId: number;

  @Column({ name: 'issue_date'})
  issueDate: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}