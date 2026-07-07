const FORM_URLS: Record<string, string> = {
  'Trandmi Quote Request': 'https://readdy.ai/api/form/d9614sbjjt5fme3c53o0',
  'Trandmi Contact': 'https://readdy.ai/api/form/d9614sbjjt5fme3c53og',
};

export async function get_form_url(formName: string): Promise<string | null> {
  return FORM_URLS[formName] || null;
}