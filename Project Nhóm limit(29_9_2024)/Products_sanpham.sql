create table Products (
	id int primary key identity(1,1),
	name nvarchar(255) not null,
	categories_id int foreign key references Categories(id),
	description nvarchar(max),
	price decimal(18,2) not null,
	stock int not null,
	image_url nvarchar(255),
	release_date date	
);