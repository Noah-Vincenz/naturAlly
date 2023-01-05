import {
  getImageSourcePath,
  getLogoSourcePath,
} from '../../src/main/util/AccountUtils';

describe('test getImageSourcePath', () => {
  it('should return Deutsche Bank image', () => {
    const result = getImageSourcePath('Deutsche Bank');
    expect(result).toBe(require('resources/img/Finance_deutsche.png'));
  });

  it('should return N26 image', () => {
    const result = getImageSourcePath('N26');
    expect(result).toBe(require('resources/img/Finance_n26.png'));
  });

  it('should return NatWest image', () => {
    const result = getImageSourcePath('NatWest');
    expect(result).toBe(require('resources/img/Finance_natwest.png'));
  });

  it('should return Sparkasse image', () => {
    const result = getImageSourcePath('Sparkasse');
    expect(result).toBe(require('resources/img/Finance_Sparkasse.png'));
  });
  it('should return Wise image', () => {
    const result = getImageSourcePath('Wise');
    expect(result).toBe(require('resources/img/Finance_Wise.png'));
  });
  it('should return Revolut image', () => {
    const result = getImageSourcePath('Revolut');
    expect(result).toBe(require('resources/img/Finance_Revolut.png'));
  });
  it('should return image', () => {
    const result = getImageSourcePath('');
    expect(result).toBe(require('resources/img/db-logo.png'));
  });
});

describe('test getLogoSourcePath', () => {
  it('should return Deutsche Bank image', () => {
    const result = getLogoSourcePath('Deutsche Bank');
    expect(result).toBe(require('resources/img/db-logo.png'));
  });
  it('should return Deutsche Bank image is large', () => {
    const result = getLogoSourcePath('Deutsche Bank', true);
    expect(result).toBe(require('resources/img/db-logo-large.png'));
  });

  it('should return N26 Bank image', () => {
    const result = getLogoSourcePath('N26 Bank');
    expect(result).toBe(require('resources/img/N26-logo.png'));
  });
  it('should return N26 Bank image is large', () => {
    const result = getLogoSourcePath('N26 Bank', true);
    expect(result).toBe(require('resources/img/N26-logo-large.png'));
  });

  it('should return Revolut image', () => {
    const result = getLogoSourcePath('Revolut');
    expect(result).toBe(require('resources/img/revolut-logo.png'));
  });
  it('should return Revolut image is large', () => {
    const result = getLogoSourcePath('Revolut', true);
    expect(result).toBe(require('resources/img/revolut-logo-large.png'));
  });

  it('should return default Bank image', () => {
    const result = getLogoSourcePath('');
    expect(result).toBe(require('resources/img/monzo-logo.png'));
  });
  it('should return default Bank image is large', () => {
    const result = getLogoSourcePath('', true);
    expect(result).toBe(require('resources/img/monzo-logo-large.png'));
  });
});
