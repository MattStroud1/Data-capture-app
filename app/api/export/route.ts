import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const format = searchParams.get('format') || 'json';

    // Get all profiles
    const profiles = db.prepare('SELECT * FROM user_profiles').all() as any[];

    if (format === 'csv') {
      // Convert to CSV
      if (profiles.length === 0) {
        return new NextResponse('No data available', { status: 404 });
      }

      const headers = Object.keys(profiles[0] as Record<string, any>);
      const csvRows = [
        headers.join(','),
        ...profiles.map((profile: any) =>
          headers.map((header) => {
            const value = profile[header];
            // Escape commas and quotes
            if (value === null || value === undefined) return '';
            const stringValue = String(value);
            if (stringValue.includes(',') || stringValue.includes('"')) {
              return `"${stringValue.replace(/"/g, '""')}"`;
            }
            return stringValue;
          }).join(',')
        ),
      ];

      return new NextResponse(csvRows.join('\n'), {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': 'attachment; filename=user_profiles.csv',
        },
      });
    }

    // Default: JSON format
    return NextResponse.json({
      success: true,
      count: profiles.length,
      profiles,
    });
  } catch (error) {
    console.error('Error exporting data:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to export data' },
      { status: 500 }
    );
  }
}
