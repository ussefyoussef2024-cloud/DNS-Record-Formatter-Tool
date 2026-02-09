function generate() {
    const domainsInput = document.getElementById('domains').value;
    const ipsInput = document.getElementById('ips').value;
    const outputArea = document.getElementById('output');

    if (!domainsInput.trim() || !ipsInput.trim()) {
        alert("Please provide both domains and IPs.");
        return;
    }

    const domains = domainsInput.split('\n').map(d => d.trim()).filter(Boolean);
    const ips = ipsInput.split('\n').map(i => i.trim()).filter(Boolean);
    
    const joinedIps = ips.join(';');
    const results = domains.map(domain => {
        return `${domain},dns.${domain},TXT,Arecords:${joinedIps}`;
    });

    outputArea.value = results.join('\n');
}

function copyOutput() {
    const outputArea = document.getElementById('output');
    const copyBtn = document.getElementById('copyBtn');
    
    if (!outputArea.value) return;

    outputArea.select();
    document.execCommand('copy');
    
    const originalText = copyBtn.innerText;
    copyBtn.innerText = "Copied!";
    copyBtn.classList.replace('bg-slate-100', 'bg-green-100');
    copyBtn.classList.replace('text-slate-700', 'text-green-700');
    
    setTimeout(() => {
        copyBtn.innerText = originalText;
        copyBtn.classList.replace('bg-green-100', 'bg-slate-100');
        copyBtn.classList.replace('text-green-700', 'text-slate-700');
    }, 2000);
}