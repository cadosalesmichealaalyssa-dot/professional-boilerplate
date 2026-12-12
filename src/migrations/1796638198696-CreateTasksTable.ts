import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTasksTable1796638198696 implements MigrationInterface {
    name = 'CreateTasksTable1796638198696';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE \`tasks\` (
                \`id\` int NOT NULL AUTO_INCREMENT,
                \`title\` varchar(150) NOT NULL,
                \`description\` text NULL,
                \`priority\` varchar(20) NOT NULL DEFAULT 'Medium',
                \`dueDate\` date NULL,
                \`status\` varchar(20) NOT NULL DEFAULT 'Pending',
                \`assignee\` varchar(100) NULL,
                \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                PRIMARY KEY (\`id\`)
            ) ENGINE=InnoDB
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE \`tasks\``);
    }
}