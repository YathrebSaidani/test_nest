import {
  Entity,
  ObjectIdColumn,
  ObjectId,
  Column,
  BeforeInsert,
  AfterInsert,
  AfterUpdate,
  BeforeRemove,
  AfterLoad,
} from 'typeorm';

@Entity()
export class User {
  @ObjectIdColumn()
  id: ObjectId;

  @Column()
  email: string;

  @Column()
  password: string;

  @Column({ default: false })
  active: boolean;

  @BeforeInsert()
  logBeforeInsert() {
    console.log('Before inserting user');
  }

  @AfterInsert()
  logAfterInsert() {
    console.log(`User inserted: ${this.email}`);
  }

  @AfterUpdate()
  logAfterUpdate() {
    console.log(`User updated: ${this.email}`);
  }

  @BeforeRemove()
  logBeforeRemove() {
    console.log(`Removing user with id ${this.id}`);
  }

  @AfterLoad()
  logAfterLoad() {
    console.log(`User loaded: ${this.email}`);
  }
}
