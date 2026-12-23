-- Campanhas passam a ter formulários; chaves e leads pertencem a um deles.
CREATE TABLE `Form` (
    `id` VARCHAR(191) NOT NULL,
    `campaignId` VARCHAR(191) NOT NULL,
    `name` VARCHAR(120) NOT NULL,
    `fields` JSON NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `Form_campaignId_createdAt_idx`(`campaignId`, `createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Cada campanha existente ganha um formulário com os campos que a API aceitava.
INSERT INTO `Form` (`id`, `campaignId`, `name`, `fields`, `createdAt`, `updatedAt`)
SELECT CONCAT('f', `id`), `id`, 'Formulário padrão',
  '[{"key":"name","label":"Nome","type":"text","required":true,"column":"name"},{"key":"email","label":"E-mail","type":"email","required":false},{"key":"phone","label":"Telefone","type":"phone","required":false},{"key":"city","label":"Cidade","type":"text","required":false,"column":"city"},{"key":"message","label":"Mensagem","type":"textarea","required":false,"column":"message"},{"key":"consent","label":"Consentimento","type":"consent","required":false}]',
  `createdAt`, CURRENT_TIMESTAMP(3)
FROM `Campaign`;

-- Chaves: da campanha para o formulário.
ALTER TABLE `ApiKey` ADD COLUMN `formId` VARCHAR(191) NULL;
UPDATE `ApiKey` SET `formId` = CONCAT('f', `campaignId`);
ALTER TABLE `ApiKey` MODIFY `formId` VARCHAR(191) NOT NULL;
ALTER TABLE `ApiKey` DROP FOREIGN KEY `ApiKey_campaignId_fkey`;
DROP INDEX `ApiKey_campaignId_idx` ON `ApiKey`;
ALTER TABLE `ApiKey` DROP COLUMN `campaignId`;
CREATE INDEX `ApiKey_formId_idx` ON `ApiKey`(`formId`);

-- Leads: `extra` dá lugar a `answers` (não há leads gravados antes desta versão).
ALTER TABLE `Lead` ADD COLUMN `formId` VARCHAR(191) NULL, ADD COLUMN `answers` JSON NULL;
UPDATE `Lead` SET `formId` = CONCAT('f', `campaignId`), `answers` = '[]';
ALTER TABLE `Lead` MODIFY `formId` VARCHAR(191) NOT NULL, MODIFY `answers` JSON NOT NULL, MODIFY `name` VARCHAR(160) NULL;
ALTER TABLE `Lead` DROP COLUMN `extra`;
CREATE INDEX `Lead_formId_createdAt_idx` ON `Lead`(`formId`, `createdAt`);

ALTER TABLE `Form` ADD CONSTRAINT `Form_campaignId_fkey` FOREIGN KEY (`campaignId`) REFERENCES `Campaign`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE `ApiKey` ADD CONSTRAINT `ApiKey_formId_fkey` FOREIGN KEY (`formId`) REFERENCES `Form`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE `Lead` ADD CONSTRAINT `Lead_formId_fkey` FOREIGN KEY (`formId`) REFERENCES `Form`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
