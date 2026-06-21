create table OrderDetails (
	id int primary key identity(1,1),
	order_id int foreign key references Orders(id),
	product_id int foreign key references products(id),
	quantity int not null,
	price decimal(18,2) not null,
);