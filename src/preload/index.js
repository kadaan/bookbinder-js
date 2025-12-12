// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at https://mozilla.org/MPL/2.0/.

// Preload script for Electron
// Currently minimal - the renderer uses web APIs that work in Electron
// Future: Could expose native file dialogs here via contextBridge

console.log('Bookbinder preload script loaded');
