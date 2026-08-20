import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
@Entity({name: 'role'})
export class Role {

      @PrimaryGeneratedColumn('uuid')
      id!: string;

      @Column({ type: 'varchar', length: 50 })
      code!: string;

      @Column({ type: 'varchar', length: 120 })
      name!: string;

      @Column({ type: 'text', nullable: true })
      is_active!: boolean;
}
