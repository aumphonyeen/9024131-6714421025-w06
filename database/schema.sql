CREATE DATABASE IF NOT EXISTS `Form_Uni`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `Form_Uni`;

CREATE TABLE IF NOT EXISTS `service_requests` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `requester_name` VARCHAR(120) NOT NULL,
  `requester_id` VARCHAR(30) NOT NULL,
  `requester_type` ENUM('student', 'staff', 'lecturer', 'external') NOT NULL,
  `faculty` VARCHAR(120) NOT NULL,
  `department` VARCHAR(120) NULL,
  `service_type` ENUM('document', 'facility', 'it', 'academic', 'other') NOT NULL,
  `subject` VARCHAR(200) NOT NULL,
  `description` TEXT NOT NULL,
  `preferred_date` DATE NULL,
  `email` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(30) NULL,
  `status` ENUM('received', 'in_progress', 'completed', 'cancelled') NOT NULL DEFAULT 'received',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_service_requests_status` (`status`),
  INDEX `idx_service_requests_created_at` (`created_at`),
  INDEX `idx_service_requests_requester_id` (`requester_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
