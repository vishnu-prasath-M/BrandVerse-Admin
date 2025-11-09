import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { Settings } from '@/lib/types';

export async function GET() {
  try {
    const settings = db.read<Settings>('settings.json', {
      siteName: 'My Marketing Website',
      siteDescription: 'A modern marketing website',
      siteLogo: '',
      contactEmail: 'info@example.com',
      socialMedia: {
        facebook: '',
        twitter: '',
        instagram: '',
        linkedin: '',
      },
    });
    return NextResponse.json(settings);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch settings' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const data = await request.json();
    const currentSettings = db.read<Settings>('settings.json', {
      siteName: 'My Marketing Website',
      siteDescription: 'A modern marketing website',
      siteLogo: '',
      contactEmail: 'info@example.com',
      socialMedia: {
        facebook: '',
        twitter: '',
        instagram: '',
        linkedin: '',
      },
    });

    const updatedSettings = {
      ...currentSettings,
      ...data,
      socialMedia: {
        ...currentSettings.socialMedia,
        ...(data.socialMedia || {}),
      },
    };

    db.write('settings.json', updatedSettings);

    return NextResponse.json(updatedSettings);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update settings' },
      { status: 500 }
    );
  }
}










