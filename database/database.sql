CREATE TABLE sections (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sectionName VARCHAR(255) NOT NULL,
    image VARCHAR(500),
    position INT NOT NULL UNIQUE,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,

    section_id INT NOT NULL,

    name VARCHAR(255) NOT NULL,

    description TEXT,

    image VARCHAR(500),

    bannerImage VARCHAR(500),

    products INT DEFAULT 0,

    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (section_id)
        REFERENCES sections(id)
        ON DELETE CASCADE
);

CREATE TABLE products (

    id INT AUTO_INCREMENT PRIMARY KEY,

    category_id INT,

    section_id INT,

    productName VARCHAR(255),

    productCode VARCHAR(100),

    price DECIMAL(10,2),

    fabric VARCHAR(255),

    size JSON,

    description TEXT,

    image JSON,             
    
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (category_id)
        REFERENCES categories(id)
        ON DELETE SET NULL,

    FOREIGN KEY (section_id)
        REFERENCES sections(id)
        ON DELETE SET NULL
);

CREATE TABLE media (

    id INT AUTO_INCREMENT PRIMARY KEY,

    title VARCHAR(255),

    file VARCHAR(500),

    type VARCHAR(50),

    link VARCHAR(500),

    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);