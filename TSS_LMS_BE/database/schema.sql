CREATE TABLE IF NOT EXISTS rol (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nombre_rol VARCHAR(50) NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_rol_nombre (nombre_rol)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO rol (id, nombre_rol) VALUES
    (1, 'administrador'),
    (2, 'estudiante'),
    (3, 'docente');

CREATE TABLE IF NOT EXISTS usuario (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nombre_completo VARCHAR(150) NOT NULL,
    id_rol INT UNSIGNED NOT NULL,
    email VARCHAR(254) NOT NULL,
    password VARCHAR(255) NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_usuario_email (email),
    KEY idx_usuario_rol (id_rol),
    CONSTRAINT fk_usuario_rol FOREIGN KEY (id_rol) REFERENCES rol (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS clase (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nombre_clase VARCHAR(150) NOT NULL,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS usuario_clase (
    id_clase INT UNSIGNED NOT NULL,
    id_usuario INT UNSIGNED NOT NULL,
    PRIMARY KEY (id_clase, id_usuario),
    KEY idx_usuario_clase_usuario (id_usuario),
    CONSTRAINT fk_usuario_clase_clase FOREIGN KEY (id_clase) REFERENCES clase (id) ON DELETE CASCADE,
    CONSTRAINT fk_usuario_clase_usuario FOREIGN KEY (id_usuario) REFERENCES usuario (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS capitulo (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    titulo_capitulo VARCHAR(200) NOT NULL,
    titulo_material VARCHAR(200) NULL,
    descripcion_material TEXT NULL,
    titulo_foro VARCHAR(200) NULL,
    descripcion_foro TEXT NULL,
    estado_foro TINYINT UNSIGNED NOT NULL DEFAULT 1,
    id_clase INT UNSIGNED NOT NULL,
    PRIMARY KEY (id),
    KEY idx_capitulo_clase (id_clase),
    CONSTRAINT fk_capitulo_clase FOREIGN KEY (id_clase) REFERENCES clase (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS archivo (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    enlace TEXT NULL,
    id_capitulo INT UNSIGNED NOT NULL,
    contenido LONGTEXT NULL,
    tipo VARCHAR(50) NULL,
    nombre_archivo VARCHAR(255) NULL,
    PRIMARY KEY (id),
    KEY idx_archivo_capitulo (id_capitulo),
    CONSTRAINT fk_archivo_capitulo FOREIGN KEY (id_capitulo) REFERENCES capitulo (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS practica (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    id_capitulo INT UNSIGNED NOT NULL,
    contenido LONGTEXT NULL,
    titulo_practica VARCHAR(200) NULL,
    descripcion_practica TEXT NULL,
    PRIMARY KEY (id),
    KEY idx_practica_capitulo (id_capitulo),
    CONSTRAINT fk_practica_capitulo FOREIGN KEY (id_capitulo) REFERENCES capitulo (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS mensaje (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    id_capitulo INT UNSIGNED NOT NULL,
    contenido TEXT NOT NULL,
    autor VARCHAR(150) NOT NULL,
    PRIMARY KEY (id),
    KEY idx_mensaje_capitulo (id_capitulo),
    CONSTRAINT fk_mensaje_capitulo FOREIGN KEY (id_capitulo) REFERENCES capitulo (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS contribucion (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    id_usuario INT UNSIGNED NOT NULL,
    titulo VARCHAR(200) NOT NULL,
    descripcion TEXT NULL,
    className VARCHAR(150) NULL,
    codigo LONGTEXT NULL,
    PRIMARY KEY (id),
    KEY idx_contribucion_usuario (id_usuario),
    CONSTRAINT fk_contribucion_usuario FOREIGN KEY (id_usuario) REFERENCES usuario (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS mensaje_contribucion (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    id_autor INT UNSIGNED NOT NULL,
    id_contribucion INT UNSIGNED NOT NULL,
    contenido TEXT NOT NULL,
    PRIMARY KEY (id),
    KEY idx_mensaje_contribucion_autor (id_autor),
    KEY idx_mensaje_contribucion_contribucion (id_contribucion),
    CONSTRAINT fk_mensaje_contribucion_autor FOREIGN KEY (id_autor) REFERENCES usuario (id) ON DELETE CASCADE,
    CONSTRAINT fk_mensaje_contribucion_contribucion FOREIGN KEY (id_contribucion) REFERENCES contribucion (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS mensaje_usuario (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    id_emisor INT UNSIGNED NOT NULL,
    id_receptor INT UNSIGNED NOT NULL,
    contenido TEXT NOT NULL,
    PRIMARY KEY (id),
    KEY idx_mensaje_usuario_conversacion (id_emisor, id_receptor),
    KEY idx_mensaje_usuario_receptor (id_receptor),
    CONSTRAINT fk_mensaje_usuario_emisor FOREIGN KEY (id_emisor) REFERENCES usuario (id) ON DELETE CASCADE,
    CONSTRAINT fk_mensaje_usuario_receptor FOREIGN KEY (id_receptor) REFERENCES usuario (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS tarea (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    id_capitulo INT UNSIGNED NOT NULL,
    descripcion TEXT NOT NULL,
    PRIMARY KEY (id),
    KEY idx_tarea_capitulo (id_capitulo),
    CONSTRAINT fk_tarea_capitulo FOREIGN KEY (id_capitulo) REFERENCES capitulo (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS respuesta_tarea (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    id_usuario INT UNSIGNED NOT NULL,
    id_tarea INT UNSIGNED NOT NULL,
    mensaje TEXT NULL,
    codigo LONGTEXT NULL,
    enlace TEXT NULL,
    nota DECIMAL(5,2) NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_respuesta_tarea_usuario (id_tarea, id_usuario),
    KEY idx_respuesta_tarea_usuario (id_usuario),
    CONSTRAINT fk_respuesta_tarea_usuario FOREIGN KEY (id_usuario) REFERENCES usuario (id) ON DELETE CASCADE,
    CONSTRAINT fk_respuesta_tarea_tarea FOREIGN KEY (id_tarea) REFERENCES tarea (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
