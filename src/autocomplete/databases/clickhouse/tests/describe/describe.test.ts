import {TableOrViewSuggestion} from '../../../../shared/index.js';
import {parseClickHouseQueryWithCursor} from '../../index.js';

test.each([
    'DESCRIBE |',
    'DESCRIBE TABLE |',
    'DESCRIBE /* test comment */ TABLE /* test comment */ |',
    'DESC TABLE test_database./* test comment */ |',
    'DESC |',
    'DESC TABLE |',
    'DESCRIBE test_database.|',
    'DESCRIBE TABLE test_database.test_|',
    'DESCRIBE TABLE test_database. |',
    'DESC TABLE `test_database`.|',
])('should suggest tables and views in %s', (query) => {
    const result = parseClickHouseQueryWithCursor(query);

    expect(result.suggestViewsOrTables).toBe(TableOrViewSuggestion.ALL);
});

test.each([
    'DESCRIBE TABLE test_table |',
    'DESCRIBE test_database.TABLE |',
    'DESCRIBE test_function(|',
    'DESCRIBE (SELECT | FROM test_table)',
])('should not suggest tables or views in %s', (query) => {
    const result = parseClickHouseQueryWithCursor(query);

    expect(result.suggestViewsOrTables).toBeUndefined();
});

test.each([
    ['DESCRIBE (SELECT * FROM |)', TableOrViewSuggestion.ALL],
    ['DESCRIBE TABLE (SELECT * FROM |)', TableOrViewSuggestion.TABLES],
])('should preserve table suggestions inside the subquery in %s', (query, expected) => {
    const result = parseClickHouseQueryWithCursor(query);

    expect(result.suggestViewsOrTables).toBe(expected);
});
