import * as fs from 'fs';
import * as path from 'path';
import { parse } from 'csv-parse/sync';

export interface CredentialsRow {
    username: string;
    password: string;
}

function normalizeInputPath(filePath: string): string {
    // Preserve a leading UNC double-backslash prefix before normalizing separators.
    if (filePath.startsWith('\\\\')) {
        const rest = filePath.slice(2).replace(/\\/g, path.sep);
        return `\\\\${rest}`;
    }

    return filePath.replace(/\\/g, path.sep);
}

export function readCsvData(filePath: string): CredentialsRow[] {
    const normalizedPath = normalizeInputPath(filePath);
    const candidates = path.isAbsolute(normalizedPath)
        ? [normalizedPath]
        : [
            path.resolve(normalizedPath),
            path.resolve(__dirname, '..', normalizedPath),
        ];

    const resolvedPath = candidates.find((candidate) => fs.existsSync(candidate));

    if (!resolvedPath) {
        throw new Error(
            `CSV file not found: ${filePath}\nChecked:\n${candidates.join('\n')}`,
        );
    }

    const content = fs.readFileSync(resolvedPath, 'utf8');
    if (!content.trim()) {
        throw new Error(`CSV file is empty or has no header: ${resolvedPath}`);
    }

    let hasInvalidHeader = false;

    const rows: Array<Record<string, string>> = parse(content, {
        columns: (header: string[]) => {
            const cols = header.map((col) => col.trim());
            if (!cols.includes('username') || !cols.includes('password')) {
                hasInvalidHeader = true;
            }
            return cols;
        },
        skip_empty_lines: true,
        trim: true,
        bom: true,
    });

    if (hasInvalidHeader) {
        throw new Error(
            `Invalid CSV header in ${resolvedPath}: expected "username" and "password" columns`,
        );
    }

    if (rows.length === 0) {
        throw new Error(`CSV file contains no data rows: ${resolvedPath}`);
    }

    return rows.map((row, index) => {
        if (!row.username || !row.password) {
            throw new Error(
                `Invalid CSV row ${index + 2} in ${resolvedPath}: expected non-empty "username" and "password" columns`,
            );
        }

        return {
            username: row.username,
            password: row.password,
        };
    });
}