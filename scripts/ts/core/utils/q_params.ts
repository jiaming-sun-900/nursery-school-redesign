// Portfolio copy: no study metadata needed. Run as a plain website (sandbox mode, no alerts).
const qParams = new URL(window.location.href).searchParams;
export const params = {
    wustl_key: qParams.get('wustl_key') ?? '',
    sandbox: true,
    project: qParams.get('project') ?? '',
    iteration: parseInt(qParams.get('iteration') ?? '0', 10) || 0,
    tag: qParams.get('tag') ?? '',
};
