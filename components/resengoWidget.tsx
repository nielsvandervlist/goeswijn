import { useEffect } from 'react';

const TEBI_SCRIPT_ID = 'tebi';
const TEBI_SCRIPT_SRC = 'https://live.tebi.co/ecom/widget-manager.js';
const TEBI_WIDGET_TOKEN =
    '902219_3174258d91e5e94726bff291b020f7c6f58b86f3a05984cf5fc4b0a09fe38005';

export default function ResengoWidget() {
    useEffect(() => {
        if (document.getElementById(TEBI_SCRIPT_ID)) {
            return;
        }

        const script = document.createElement('script');
        script.src = TEBI_SCRIPT_SRC;
        script.id = TEBI_SCRIPT_ID;
        script.dataset.widgetToken = TEBI_WIDGET_TOKEN;
        script.dataset.noMinify = '1';

        document.body.appendChild(script);
    }, []);

    return null;
}
