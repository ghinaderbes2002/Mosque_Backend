-- CreateTable
CREATE TABLE `activities` (
    `activity_id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(25) NOT NULL,
    `details` VARCHAR(255) NOT NULL,
    `mosque_id` INTEGER NOT NULL,

    INDEX `mosque_id`(`mosque_id`),
    PRIMARY KEY (`activity_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mosque_images` (
    `image_id` INTEGER NOT NULL AUTO_INCREMENT,
    `image_url` VARCHAR(191) NOT NULL,
    `mosque_id` INTEGER NOT NULL,

    INDEX `mosque_id`(`mosque_id`),
    PRIMARY KEY (`image_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `mosques` (
    `mosque_id` INTEGER NOT NULL AUTO_INCREMENT,
    `name_mosque` VARCHAR(25) NOT NULL,
    `address` VARCHAR(25) NOT NULL,
    `latitude` FLOAT NOT NULL,
    `longitude` FLOAT NOT NULL,
    `phone_number` VARCHAR(25) NOT NULL,
    `is_historical` BOOLEAN NOT NULL,

    PRIMARY KEY (`mosque_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ratings` (
    `rating_id` INTEGER NOT NULL AUTO_INCREMENT,
    `rating_value` INTEGER NOT NULL,
    `comment` VARCHAR(255) NOT NULL,
    `user_id` INTEGER NOT NULL,
    `mosque_id` INTEGER NOT NULL,

    INDEX `mosque_id`(`mosque_id`),
    INDEX `user_id`(`user_id`),
    PRIMARY KEY (`rating_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `services` (
    `service_id` INTEGER NOT NULL AUTO_INCREMENT,
    `service_name` VARCHAR(25) NOT NULL,
    `description` VARCHAR(255) NOT NULL,
    `mosque_id` INTEGER NOT NULL,

    INDEX `mosque_id`(`mosque_id`),
    PRIMARY KEY (`service_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `users` (
    `user_id` INTEGER NOT NULL AUTO_INCREMENT,
    `name_user` VARCHAR(25) NOT NULL,
    `email` VARCHAR(25) NOT NULL,
    `password` VARCHAR(25) NOT NULL,
    `phone_number` VARCHAR(25) NOT NULL,

    PRIMARY KEY (`user_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `activities` ADD CONSTRAINT `activities_ibfk_1` FOREIGN KEY (`mosque_id`) REFERENCES `mosques`(`mosque_id`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `mosque_images` ADD CONSTRAINT `mosque_images_ibfk_1` FOREIGN KEY (`mosque_id`) REFERENCES `mosques`(`mosque_id`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `ratings` ADD CONSTRAINT `ratings_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users`(`user_id`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `ratings` ADD CONSTRAINT `ratings_ibfk_2` FOREIGN KEY (`mosque_id`) REFERENCES `mosques`(`mosque_id`) ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE `services` ADD CONSTRAINT `services_ibfk_1` FOREIGN KEY (`mosque_id`) REFERENCES `mosques`(`mosque_id`) ON DELETE RESTRICT ON UPDATE RESTRICT;
