package com.ssk.config;

import org.hibernate.community.dialect.SQLiteDialect;
import org.hibernate.dialect.unique.CreateTableUniqueDelegate;
import org.hibernate.dialect.unique.UniqueDelegate;

public class DevSQLiteDialect extends SQLiteDialect {
    // SQLite requires unique constraints in CREATE TABLE, not ALTER TABLE.
    private final UniqueDelegate unique = new CreateTableUniqueDelegate(this);

    @Override
    public UniqueDelegate getUniqueDelegate() {
        return unique;
    }
}
