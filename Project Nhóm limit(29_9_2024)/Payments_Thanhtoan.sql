create table Payments(
	id int primary key identity(1,1),
	oreder_id int foreign key references Orders(id),
	payment_method nvarchar(50),
	payment_date datetime default getdate(),
	payment_status nvarchar(50)
);