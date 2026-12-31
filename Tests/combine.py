"""Run from repository root after editing either subscription."""
from pathlib import Path
import subprocess
import re

def read(name):
    body, hosts = Path(name+'.snippet').read_text().split('# 仅解密命中规则所需的精确主机\nhostname = ')
    return body.rstrip(), set(hosts.strip().split(', '))

base, hosts = read('Rakers')
extra, additional = read('Native')
assert not hosts & additional
# Keep X profile and timeline connections outside MitM.
for host in hosts | additional:
    assert host != '*' and host.lower().split(".")[-2:] not in (["x", "com"], ["twitter", "com"], ["twimg", "com"])
title, rest = base.split('\n', 1)
body = title+' · 含实验项，单独订阅\n'+rest+'\n'+'\n'.join(extra.splitlines()[2:])
rules = [s for s in body.splitlines() if ' url ' in s]
assert len({s.split(' url ')[0] for s in rules}) == len(rules)
for line in rules:
    if ' url script-' in line:
        match = re.fullmatch(r'.+ url script-response-body https://raw\.githubusercontent\.com/Rakers1024/QuantumultX-Rewrite/([a-f0-9]{40})/(Scripts/(?:youtube|feed)\.js)',line)
        assert match
        commit, path = match.groups()
        assert subprocess.check_output(['git','show',commit+':'+path]) == Path(path).read_bytes()
Path('Rakers-All.snippet').write_text(body+'\n\n# 仅解密命中规则所需的精确主机\nhostname = '+', '.join(sorted(hosts | additional))+'\n')
