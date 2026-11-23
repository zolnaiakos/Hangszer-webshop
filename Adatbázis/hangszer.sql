CREATE TABLE `Users` (
  `UserId` int PRIMARY KEY AUTO_INCREMENT,
  `Username` varchar(100) UNIQUE NOT NULL,
  `Email` varchar(255) UNIQUE NOT NULL,
  `PasswordHash` varchar(255) NOT NULL,
  `Role` varchar(20) NOT NULL DEFAULT 'customer'
);

CREATE TABLE `Categories` (
  `CategoryId` int PRIMARY KEY AUTO_INCREMENT,
  `CategoryName` varchar(100) UNIQUE NOT NULL,
  `Description` text
);

CREATE TABLE `Products` (
  `ProductId` int PRIMARY KEY AUTO_INCREMENT,
  `CategoryId` int NOT NULL,
  `ProductName` varchar(255) NOT NULL,
  `Description` text,
  `ImageURL` varchar(500),
  `IsActive` boolean NOT NULL DEFAULT true,
  `SalePrice` decimal(10,2) CHECK (`SalePrice` >= 0),

  FOREIGN KEY (`CategoryId`) REFERENCES `Categories` (`CategoryId`)
);

CREATE TABLE `Cart` (
  `CartId` int PRIMARY KEY AUTO_INCREMENT,
  `UserId` int,
  `GuestToken` varchar(100) UNIQUE,
  `CreatedAt` datetime,

   FOREIGN KEY (`UserId`) REFERENCES `Users` (`UserId`)
);

CREATE TABLE `Orders` (
  `OrderId` int PRIMARY KEY AUTO_INCREMENT,
  `UserId` int,
  `OrderDate` datetime NOT NULL,
  `Status` varchar(50) NOT NULL,
  `TotalPrice` decimal(10,2) NOT NULL,
  `PaymentMethod` varchar(50) NOT NULL,
  `Terms` boolean NOT NULL,

   FOREIGN KEY (`UserId`) REFERENCES `Users` (`UserId`)
);

CREATE TABLE `ProductVariants` (
  `VariantId` int PRIMARY KEY AUTO_INCREMENT,
  `ProductId` int NOT NULL,
  `VariantName` varchar(100) NOT NULL,
  `Color` varchar(50),
  `Size` varchar(50),
  `Price` decimal(10,2) NOT NULL CHECK (`Price` >= 0),

   FOREIGN KEY (`ProductId`) REFERENCES `Products` (`ProductId`)
);

CREATE TABLE `Wishlist` (
  `UserId` int NOT NULL,
  `ProductId` int NOT NULL,
  `CreatedAt` datetime,
  PRIMARY KEY (`UserId`, `ProductId`),

  FOREIGN KEY (`UserId`) REFERENCES `Users` (`UserId`),
  FOREIGN KEY (`ProductId`) REFERENCES `Products` (`ProductId`)
);

CREATE TABLE `Reviews` (
  `ReviewId` int PRIMARY KEY AUTO_INCREMENT,
  `UserId` int NOT NULL,
  `ProductId` int NOT NULL,
  `Rating` int NOT NULL  CHECK (`Rating` BETWEEN 1 AND 5),
  `Comment` text,
  `CreatedAt` datetime,
  UNIQUE (`UserId`, `ProductId`),

  FOREIGN KEY (`UserId`) REFERENCES `Users` (`UserId`),
  FOREIGN KEY (`ProductId`) REFERENCES `Products` (`ProductId`)

);

CREATE TABLE `ProductBundles` (
  `BundleId` int PRIMARY KEY AUTO_INCREMENT,
  `ProductId` int NOT NULL,
  `BundleName` varchar(150) NOT NULL,
  `Description` text,
  `BundlePrice` decimal(10,2) NOT NULL CHECK (`BundlePrice` >= 0),

  FOREIGN KEY (`ProductId`) REFERENCES `Products` (`ProductId`)
);

CREATE TABLE `Deliveries` (
  `DeliveryId` int PRIMARY KEY AUTO_INCREMENT,
  `OrderId` int UNIQUE NOT NULL,
  `FirstName` varchar(100) NOT NULL,
  `LastName` varchar(100) NOT NULL,
  `CompanyName` varchar(150),
  `Email` varchar(255) NOT NULL,
  `Phone` varchar(30) NOT NULL,
  `PostalCode` varchar(10) NOT NULL,
  `Address` varchar(255) NOT NULL,
  `DeliveryStatus` varchar(50),


  FOREIGN KEY (`OrderId`) REFERENCES `Orders` (`OrderId`)
);

CREATE TABLE `Stock` (
  `StockId` int PRIMARY KEY AUTO_INCREMENT,
  `VariantId` int UNIQUE NOT NULL,
  `Quantity` int NOT NULL DEFAULT 0 CHECK (`Quantity` >= 0),

  FOREIGN KEY (`VariantId`) REFERENCES `ProductVariants` (`VariantId`)
  
);

CREATE TABLE `CartItems` (
  `CartItemId` int PRIMARY KEY AUTO_INCREMENT,
  `CartId` int NOT NULL,
  `VariantId` int NOT NULL,
  `Quantity` int NOT NULL CHECK (`Quantity` > 0),
  UNIQUE (`CartId`, `VariantId`),

  FOREIGN KEY (`CartId`)REFERENCES `Cart` (`CartId`),
  FOREIGN KEY (`VariantId`)REFERENCES `ProductVariants` (`VariantId`)

);

CREATE TABLE `OrderItems` (
  `OrderItemId` int PRIMARY KEY AUTO_INCREMENT,
  `OrderId` int NOT NULL,
  `VariantId` int NOT NULL,
  `Quantity` int NOT NULL  CHECK (`Quantity` > 0),
  `UnitPrice` decimal(10,2) NOT NULL CHECK (`UnitPrice` >= 0),

  FOREIGN KEY (`OrderId`) REFERENCES `Orders` (`OrderId`),
  FOREIGN KEY (`VariantId`) REFERENCES `ProductVariants` (`VariantId`)
 
);

CREATE TABLE `BundleItems` (
  `BundleItemId` int PRIMARY KEY AUTO_INCREMENT,
  `BundleId` int NOT NULL,
  `VariantId` int NOT NULL,
  `Quantity` int NOT NULL CHECK (`Quantity` > 0),
  UNIQUE (`BundleId`, `VariantId`),

  FOREIGN KEY (`BundleId`) REFERENCES `ProductBundles` (`BundleId`),
  FOREIGN KEY (`VariantId`) REFERENCES `ProductVariants` (`VariantId`)
  
);