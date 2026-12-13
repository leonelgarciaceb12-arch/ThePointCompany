ALTER TABLE `products` MODIFY COLUMN `stock` decimal(12,3) NOT NULL DEFAULT '0';
ALTER TABLE `sale_items` ADD `decantMl` decimal(10,2) NULL;
ALTER TABLE `stock_movements` MODIFY COLUMN `quantity` decimal(12,3) NOT NULL;
