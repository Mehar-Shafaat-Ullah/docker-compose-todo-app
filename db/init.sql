CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    task VARCHAR(255) NOT NULL
);

INSERT INTO tasks (task) VALUES ("Learn Docker Compose"), ("Build a project");
