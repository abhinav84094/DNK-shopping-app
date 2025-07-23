create database products;

use products;
CREATE TABLE items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(100) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  stock INT DEFAULT 0,
  category varchar(50) NOT null,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO items (title, description, price, stock, category)
VALUES 
  ('Wireless Mouse', 'Ergonomic wireless mouse with USB receiver.', 25.99, 50, 'electronic');
  
  
Select * from items

select * from items where id=22;

INSERT INTO items (title, description, price, stock, category)
VALUES ('HP Pavilion', 'This is a student laptop', 60000, 10, 'Electronics');

Delete from items where id=15;

ALTER TABLE items ADD COLUMN image_url VARCHAR(255);

ALTER TABLE items RENAME COLUMN image_url TO image;







create table user_det (
user_id varchar(10) primary KEY,
user_name varchar(50) NOT NULL,
user_contact int(10)
);
select *FROM user_det;


