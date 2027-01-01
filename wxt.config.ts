import { defineConfig } from 'wxt';
import tailwindcss from '@tailwindcss/vite';
import svg from '@poppanator/sveltekit-svg';

// See https://wxt.dev/api/reference/wxt/interfaces/inlineconfig.html
export default defineConfig({
	srcDir: 'src',
	vite: () => ({ plugins: [tailwindcss(), svg()] }),
	modules: ['@wxt-dev/module-svelte'],
	manifestVersion: 3,
	manifest: {
		name: 'YouTube Music Sync',
		description: 'An extension to sync ListenBrainz and YouTube Music',
		permissions: ['storage'],
		host_permissions: [
			'https://api.listenbrainz.org/*',
			"https://music.youtube.com/*",
			"https://coverartarchive.org/release/*"
		],
		icons: {
			48: 'icon/48.png',
			128: 'icon/128.png',
		},
		browser_specific_settings: {
			gecko: {
				id: 'yt-music-sync-public@afonseca.dev',
				data_collection_permissions: {
					required: ['authenticationInfo'],
				},
			},
		},
	},
	webExt: {
		disabled: true,
	},
});
