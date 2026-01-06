import json


def process_domains(json_file='data.json'):
    with open(json_file, 'r') as f:
        data = json.load(f)

    type_to_file = {
        'block': 'block.txt',
        'higher': 'higher.txt',
        'lower': 'lower.txt',
        'pin': 'pin.txt'
    }

    for type_name, filename in type_to_file.items():
        try:
            with open(filename, 'r') as f:
                existing = set(line.strip() for line in f if line.strip())
        except FileNotFoundError:
            existing = set()

        new_domains = set(data.get(type_name, []))
        combined = existing | new_domains

        sorted_domains = sorted(combined)
        with open(filename, 'w') as f:
            f.write('\n'.join(sorted_domains))
            if sorted_domains:
                f.write('\n')

        print(f"{filename}: {len(existing)} -> {len(combined)} domains")


if __name__ == '__main__':
    process_domains()
