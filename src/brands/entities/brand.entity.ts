import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * Brand entity representing a brand in the system
 */
@Entity('brands')
export class Brand {
  /**
   * Unique identifier for the brand (UUID)
   */
  @PrimaryGeneratedColumn('uuid')
  id: string;

  /**
   * Name of the brand
   */
  @Column({ type: 'varchar', length: 255, unique: true })
  name: string;

  /**
   * Optional link/URL for the brand
   */
  @Column({ type: 'varchar', length: 500, nullable: true })
  link?: string;

  /**
   * Optional description of the brand
   */
  @Column({ type: 'text', nullable: true })
  description?: string;

  /**
   * Timestamp when the brand was created
   */
  @CreateDateColumn()
  createdAt: Date;

  /**
   * Timestamp when the brand was last updated
   */
  @UpdateDateColumn()
  updatedAt: Date;
}
